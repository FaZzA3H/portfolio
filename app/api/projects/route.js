import { NextResponse } from "next/server";
import { createProject, deleteProject, isAdmin, listProjects, supabaseConfigured, updateProject } from "../../../lib/server-projects";

export const dynamic = "force-dynamic";

export async function GET() {
  try { return NextResponse.json(await listProjects()); }
  catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}

function guard(request) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!supabaseConfigured) return NextResponse.json({ error: "Database not configured yet. Add Supabase env vars (see README)." }, { status: 503 });
  return null;
}

export async function POST(request) {
  const blocked = guard(request); if (blocked) return blocked;
  const body = await request.json();
  if (!body.title?.trim()) return NextResponse.json({ error: "Title required" }, { status: 400 });
  try { return NextResponse.json({ project: await createProject(body) }, { status: 201 }); }
  catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
export async function PUT(request) {
  const blocked = guard(request); if (blocked) return blocked;
  const body = await request.json();
  try {
    const project = await updateProject(body.id, body);
    return project ? NextResponse.json({ project }) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
export async function DELETE(request) {
  const blocked = guard(request); if (blocked) return blocked;
  const { id } = await request.json();
  try { await deleteProject(id); return NextResponse.json({ ok: true }); }
  catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
