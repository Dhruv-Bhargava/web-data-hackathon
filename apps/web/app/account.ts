import { cookies } from "next/headers";
import { cache } from "react";

const sessionCookie = "node0_session";
const allowedActions: Record<string, string[]> = {
  GET: ["intelligence-status", "deep-research-status", "company-analytics-status", "start", "callback", "project-export"],
  POST: ["refresh-intelligence", "deep-research", "sign-out", "ecosystems", "claims", "research", "projects", "password", "onboarding", "enrich-profile", "bookmarks", "moderation", "refresh-company-analytics"],
};

type Account = {
  role: string;
  portal: "student" | "general" | "founder";
  goals: string[];
  csrf: string;
  onboarding_pending: boolean;
  profile?: { name?: string; affiliation?: string; designation?: string; location?: string; roles?: string[]; interests?: string[] };
  ecosystems: { id: string; name: string; description: string }[];
  claims: { company: string; status: string }[];
};

function apiUrl(action: string) {
  return new URL(`/account-api/${action}`, process.env.API_BASE_URL ?? "http://127.0.0.1:8016");
}

export async function accountStatus(): Promise<{ providers: string[]; origin: string | null; password: boolean }> {
  try {
    const result = await fetch(apiUrl("status"), { cache: "no-store", signal: AbortSignal.timeout(5000) });
    if (result.ok) return await result.json();
  } catch {}
  return { providers: [], origin: null, password: false };
}

export const getAccount = cache(async (): Promise<Account | null> => {
  const session = (await cookies()).get(sessionCookie);
  if (!session) return null;
  const result = await fetch(apiUrl("me"), {
    headers: { Cookie: `${sessionCookie}=${session.value}` },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (result.status === 401) return null;
  if (!result.ok) throw new Error("Account service unavailable");
  return result.json();
});

export async function forwardAccountRequest(request: Request, action: string) {
  if (!allowedActions[request.method]?.includes(action)) {
    return new Response("Account action not found", { status: 404 });
  }
  const url = apiUrl(action);
  url.search = new URL(request.url).search;
  const headers = new Headers();
  const session = (await cookies()).get(sessionCookie);
  if (session) headers.set("Cookie", `${sessionCookie}=${session.value}`);
  let body: string | undefined;
  if (request.method === "POST") {
    const contentType = request.headers.get("content-type");
    if (!contentType?.startsWith("application/x-www-form-urlencoded")) {
      return new Response("Unsupported form format", { status: 415 });
    }
    headers.set("Content-Type", contentType);
    const origin = request.headers.get("origin");
    if (origin) headers.set("Origin", origin);
    const reader = request.body?.getReader();
    const decoder = new TextDecoder();
    body = "";
    let size = 0;
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 16384) {
          await reader.cancel();
          return new Response("Form too large", { status: 413 });
        }
        body += decoder.decode(value, { stream: true });
      }
      body += decoder.decode();
    }
  }
  try {
    const upstream = await fetch(url, {
      method: request.method, headers, body, cache: "no-store",
      redirect: "manual", signal: AbortSignal.timeout(action === "enrich-profile" ? 75000 : 15000),
    });
    const responseHeaders = new Headers({ "Cache-Control": "no-store" });
    for (const name of ["Location", "Content-Type", "Content-Disposition"]) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    for (const cookie of upstream.headers.getSetCookie()) responseHeaders.append("Set-Cookie", cookie);
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return new Response("Account service unavailable. Try again shortly.", { status: 503 });
  }
}

export async function accountData<T>(action: string, query?: URLSearchParams): Promise<T | null> {
  const session = (await cookies()).get(sessionCookie);
  if (!session) return null;
  const url = apiUrl(action);
  if (query) url.search = query.toString();
  const response = await fetch(url, {
    headers: { Cookie: `${sessionCookie}=${session.value}` }, cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if ([401, 403, 404].includes(response.status)) return null;
  if (!response.ok) throw new Error("Account service unavailable");
  return response.json();
}
