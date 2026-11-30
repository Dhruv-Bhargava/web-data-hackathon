"""NODE0 development services and structured terminal log viewer."""

import argparse
import asyncio
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import time
from contextlib import ExitStack
from datetime import datetime
from pathlib import Path
from queue import Empty, SimpleQueue
from threading import Event, Lock, Thread
from urllib.request import urlopen

from playwright.sync_api import Error as BrowserError
from playwright.sync_api import sync_playwright
from rich.text import Text
from textual.app import App, ComposeResult
from textual.binding import Binding
from textual.widgets import Footer, RichLog, Static, TabbedContent, TabPane
from watchfiles import PythonFilter, watch

ROOT = Path(__file__).resolve().parents[1]
API = ROOT / "apps/api"
WEB = ROOT / "apps/web"
LOGS = ROOT / ".startup-logs"
SOURCES = ("browser", "backend", "frontend")
ANSI = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]")
LEVEL = re.compile(r"\b(DEBUG|INFO|WARNING|WARN|ERROR|CRITICAL|FATAL)(?=\s*:)", re.I)
COLORS = {"ERROR": "red", "CRITICAL": "red", "WARN": "yellow", "WARNING": "yellow", "DEBUG": "dim"}


def free_port(preferred):
    for port in range(preferred, preferred + 100):
        with socket.socket() as probe:
            probe.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            try:
                probe.bind(("127.0.0.1", port))
            except OSError:
                continue
            return port
    raise RuntimeError(f"No available port from {preferred} to {preferred + 99}")


def wait_http(url, process, timeout=90):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline and process.poll() is None:
        try:
            with urlopen(url, timeout=3) as response:
                return response.read()
        except OSError:
            time.sleep(0.25)
    raise RuntimeError(f"Service unavailable at {url}. See {LOGS} for details.")


class DevSession:
    def __init__(self, headless):
        self.headless = headless
        self.records = SimpleQueue()
        self.shutdown = Event()
        self.refresh_browser = Event()
        self.browser_ready = Event()
        self.console_captured = Event()
        self.browser_failed = Event()
        self.processes = {}
        self.process_lock = Lock()
        self.threads = []
        self.api_url = ""
        self.web_url = ""

    def emit(self, source, level, event, message, **details):
        self.records.put({
            "timestamp": datetime.now().astimezone().isoformat(timespec="milliseconds"),
            "source": source, "level": level, "event": event, "message": ANSI.sub("", message),
            **details,
        })

    def start(self):
        api_port = free_port(8016)
        web_port = free_port(3000)
        self.api_url = f"http://127.0.0.1:{api_port}"
        self.web_url = f"http://127.0.0.1:{web_port}"
        self.start_backend()
        self.spawn("frontend", [
            shutil.which("node"), "node_modules/next/dist/bin/next", "dev",
            "--hostname", "127.0.0.1", "--port", str(web_port),
        ], WEB)
        self.thread(self.run_browser)
        self.thread(self.watch_backend)

    def start_backend(self):
        self.spawn("backend", [
            sys.executable, "-m", "uvicorn", "main:app", "--host", "127.0.0.1",
            "--port", self.api_url.rsplit(":", 1)[1],
        ], API)

    def watch_backend(self):
        for changes in watch(API, watch_filter=PythonFilter(), stop_event=self.shutdown):
            files = ", ".join(sorted({Path(path).name for _, path in changes}))
            self.emit("backend", "INFO", "reload_requested", f"Python files changed: {files}")
            with self.process_lock:
                if self.shutdown.is_set():
                    return
                old_process = self.processes.pop("backend")
                self.stop_process(old_process)
                self.start_backend()

    def thread(self, target, *args):
        worker = Thread(target=target, args=args, daemon=True)
        self.threads.append(worker)
        worker.start()

    def spawn(self, source, args, cwd):
        env = dict(os.environ, API_BASE_URL=self.api_url, PYTHONUNBUFFERED="1", NO_COLOR="1")
        process = subprocess.Popen(
            args, cwd=cwd, env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            text=True, encoding="utf-8", errors="replace",
            creationflags=subprocess.CREATE_NEW_PROCESS_GROUP,
        )
        self.processes[source] = process
        self.emit(source, "INFO", "process_started", f"Process {process.pid} started", pid=process.pid)
        for stream in ("stdout", "stderr"):
            self.thread(self.read_stream, source, process, stream)

    def read_stream(self, source, process, stream):
        with getattr(process, stream) as pipe:
            for raw in pipe:
                line = ANSI.sub("", raw.rstrip())
                if not line:
                    continue
                match = LEVEL.search(line)
                level = match[1].upper() if match else ("WARN" if stream == "stderr" else "INFO")
                self.emit(source, level, "process_output", line, stream=stream, pid=process.pid)
                if source == "backend" and "Application startup complete" in line and self.browser_ready.is_set():
                    self.refresh_browser.set()
        if stream == "stdout" and not self.shutdown.is_set() and self.processes.get(source) is process:
            code = process.wait()
            self.emit(source, "ERROR" if code else "INFO", "process_exit", f"Process exited with code {code}")

    def run_browser(self):
        try:
            wait_http(self.api_url + "/ready", self.processes["backend"])
            wait_http(self.web_url + "/discover", self.processes["frontend"])
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(
                    headless=self.headless,
                    executable_path=os.getenv("NODE0_CHROMIUM_EXECUTABLE"),
                )
                context = browser.new_context()
                page = context.new_page()
                page.on("console", self.browser_console)
                page.on("pageerror", lambda error: self.emit("browser", "ERROR", "page_error", str(error)))
                page.on("requestfailed", lambda request: self.emit(
                    "browser", "WARN", "request_failed", request.failure or "Request failed",
                    method=request.method, url=request.url,
                ))
                page.on("response", lambda response: self.emit(
                    "browser", "ERROR" if response.status >= 500 else "WARN" if response.status >= 400 else "INFO",
                    "response", f"{response.request.method} {response.status} {response.url}",
                    status=response.status, url=response.url,
                ))
                page.goto(self.web_url + "/discover", wait_until="domcontentloaded")
                self.emit("browser", "INFO", "navigation", page.url)
                if self.headless:
                    page.evaluate("console.info('NODE0 dashboard browser capture OK')")
                self.browser_ready.set()
                while not self.shutdown.is_set() and not page.is_closed():
                    if self.refresh_browser.is_set():
                        self.refresh_browser.clear()
                        page.reload(wait_until="domcontentloaded", timeout=15000)
                        self.emit("browser", "INFO", "reload", "Backend restarted. Browser refreshed.")
                    page.wait_for_timeout(200)
                browser.close()
        except (BrowserError, RuntimeError) as error:
            if not self.shutdown.is_set():
                self.emit("browser", "ERROR", "browser_failure", str(error))
                self.browser_failed.set()

    def browser_console(self, event):
        level = {"warning": "WARN", "log": "INFO"}.get(event.type, event.type.upper())
        self.emit("browser", level, "console", event.text, **event.location)
        if self.headless and event.text == "NODE0 dashboard browser capture OK":
            self.console_captured.set()

    @staticmethod
    def stop_process(process):
        if process.poll() is None:
            subprocess.run(
                ["taskkill.exe", "/pid", str(process.pid), "/t", "/f"],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False,
            )
            process.wait(timeout=5)

    def close(self):
        self.shutdown.set()
        with self.process_lock:
            for process in reversed(list(self.processes.values())):
                self.stop_process(process)
        for worker in self.threads:
            worker.join(timeout=2)


class Dashboard(App):
    TITLE = "NODE0 Development Logs"
    BINDINGS = [
        Binding("tab", "rotate(1)", "Next log", priority=True),
        Binding("shift+tab", "rotate(-1)", "Previous log", priority=True),
        Binding("q", "quit", "Quit"),
    ]
    CSS = """
    TabbedContent, TabPane { height: 1fr; }
    RichLog { height: 1fr; padding: 0 1; }
    """

    def __init__(self, session, files):
        super().__init__()
        self.session = session
        self.files = files

    def compose(self) -> ComposeResult:
        yield Static(f"Web {self.session.web_url}   API {self.session.api_url}/docs", id="service-addresses")
        with TabbedContent(initial="browser"):
            for source in SOURCES:
                with TabPane(source.title(), id=source):
                    yield RichLog(id=f"{source}-log", wrap=True, max_lines=2000)
        yield Footer()

    def on_mount(self):
        self.set_interval(0.1, self.drain_logs)

    def action_rotate(self, increment):
        tabs = self.query_one(TabbedContent)
        tabs.active = SOURCES[(SOURCES.index(tabs.active) + increment) % len(SOURCES)]

    def drain_logs(self):
        for _ in range(500):
            try:
                record = self.session.records.get_nowait()
            except Empty:
                break
            write_record(self.files, record)
            log = self.query_one(f"#{record['source']}-log", RichLog)
            title = Text(f"{record['timestamp'][11:23]}  {record['level']:<8}  ", style=COLORS.get(record["level"], "cyan"))
            title.append(f"{record['event']}  ", style="dim")
            title.append(record["message"])
            log.write(title)


def write_record(files, record):
    file = files[record["source"]]
    file.write(json.dumps(record, ensure_ascii=False) + "\n")
    file.flush()


async def verify_dashboard(session, files):
    dashboard = Dashboard(session, files)
    async with dashboard.run_test() as pilot:
        tabs = dashboard.query_one(TabbedContent)
        for expected in ("backend", "frontend", "browser"):
            await pilot.press("tab")
            if tabs.active != expected:
                raise RuntimeError(f"Expected {expected} tab, got {tabs.active}")
        await pilot.press("shift+tab")
        if tabs.active != "frontend":
            raise RuntimeError("Reverse tab navigation failed")
        dashboard.drain_logs()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--smoke", action="store_true", help="Start services and check browser log capture in headless Chromium")
    args = parser.parse_args()
    LOGS.mkdir(exist_ok=True)
    session = DevSession(headless=args.smoke)
    with ExitStack() as stack:
        files = {
            source: stack.enter_context((LOGS / f"{source}.jsonl").open("a", encoding="utf-8"))
            for source in SOURCES
        }
        try:
            session.start()
            if args.smoke:
                deadline = time.monotonic() + 100
                while not session.browser_ready.is_set() and time.monotonic() < deadline:
                    if session.browser_failed.wait(0.25):
                        break
                if not session.browser_ready.is_set():
                    raise RuntimeError(f"Browser smoke check failed. Inspect {LOGS}.")
                if not session.console_captured.wait(5):
                    raise RuntimeError("Browser console capture was not recorded")
                asyncio.run(verify_dashboard(session, files))
                print(f"Ready: {session.web_url}/discover and {session.api_url}/docs")
                print("Browser console capture and TUI tab navigation verified.")
            else:
                Dashboard(session, files).run()
        finally:
            session.close()
            while not session.records.empty():
                write_record(files, session.records.get_nowait())


if __name__ == "__main__":
    main()
