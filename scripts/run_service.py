"""Run the app and durable research worker in one free web service."""

import os
import signal
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent
API = ROOT / "api"
API_ORIGIN = "http://127.0.0.1:8016"


def migrate():
    subprocess.run([sys.executable, "-m", "alembic", "upgrade", "head"], cwd=API, check=True)
    subprocess.run([sys.executable, "import_discovery.py", "--seed"], cwd=API, check=True)


def stop(_signum, _frame):
    raise SystemExit(0)


def main():
    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)
    migrate()
    processes = []
    try:
        api = subprocess.Popen([sys.executable, "-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", "8016"], cwd=API)
        processes.append(api)
        for _ in range(60):
            if api.poll() is not None:
                raise RuntimeError("API exited during startup")
            try:
                with urlopen(API_ORIGIN + "/ready", timeout=2):
                    break
            except OSError:
                time.sleep(0.5)
        else:
            raise RuntimeError("API readiness timed out")
        if os.getenv("SCRAPINGDOG_API_KEY"):
            processes.append(subprocess.Popen([sys.executable, "research_worker.py"], cwd=API))
        web_environment = {
            "PATH": os.environ.get("PATH", ""), "NODE_ENV": "production",
            "PORT": os.environ.get("PORT", "8080"), "HOSTNAME": "0.0.0.0",
            "API_BASE_URL": API_ORIGIN, "NEXT_TELEMETRY_DISABLED": "1",
        }
        processes.append(subprocess.Popen(["node", "server.js"], cwd=ROOT / "web", env=web_environment))
        while all(process.poll() is None for process in processes):
            time.sleep(0.5)
        raise RuntimeError("A NODE0 service exited")
    finally:
        for process in reversed(processes):
            if process.poll() is None:
                process.terminate()
        for process in processes:
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()


if __name__ == "__main__":
    main()
