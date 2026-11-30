import { forwardAccountRequest } from "../../account";

type Context = { params: Promise<{ action: string }> };

export async function GET(request: Request, { params }: Context) {
  return forwardAccountRequest(request, (await params).action);
}

export async function POST(request: Request, { params }: Context) {
  return forwardAccountRequest(request, (await params).action);
}
