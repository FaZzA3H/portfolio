import { seedProjects } from "./projects";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabaseConfigured = Boolean(url && serviceKey);

export function isAdmin(request) {
  const expected = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === "development" ? "faiz2026" : "");
  return Boolean(expected) && request.headers.get("x-admin-password") === expected;
}

async function supabase(path, options = {}) {
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: serviceKey,
      ...(serviceKey.startsWith("sb_") ? {} : { Authorization: `Bearer ${serviceKey}` }),
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

const fromRow = (r) => ({ id: r.id, title: r.title, category: r.category || "Project", description: r.description || "", tech: r.tech || [], link: r.link || "", image: r.image || "" });
const toRow = (p) => ({ title: p.title, category: p.category || "Project", description: p.description || "", tech: Array.isArray(p.tech) ? p.tech : [], link: p.link || "", image: p.image || "" });

export async function listProjects() {
  if (!supabaseConfigured) return { projects: seedProjects, storage: "seed" };
  const rows = await supabase("projects?select=*&order=created_at.desc");
  return { projects: rows.length ? rows.map(fromRow) : seedProjects, storage: "supabase" };
}
export async function createProject(p) {
  const rows = await supabase("projects", { method: "POST", body: JSON.stringify(toRow(p)) });
  return fromRow(rows[0]);
}
export async function updateProject(id, p) {
  const rows = await supabase(`projects?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(toRow(p)) });
  return rows[0] ? fromRow(rows[0]) : null;
}
export async function deleteProject(id) {
  await supabase(`projects?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
}
