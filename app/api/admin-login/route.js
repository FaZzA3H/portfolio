import { NextResponse } from "next/server";
import { isAdmin } from "../../../lib/server-projects";

export async function POST(request) {
  const { password } = await request.json();
  const req = new Request(request.url, { headers: { "x-admin-password": password || "" } });
  return isAdmin(req) ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false }, { status: 401 });
}
