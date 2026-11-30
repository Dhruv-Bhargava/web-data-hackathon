import { directoryRequest } from "../directory";

export async function GET() {
  const api = await directoryRequest("/ready");
  return Response.json({ status: api?.ok ? "ready" : "unavailable" }, {
    status: api?.ok ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
