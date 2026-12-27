"use client";

import { useEffect, useState } from "react";
import { loadProjects, saveProjects } from "../../lib/projects";

const empty = { id: "", title: "", category: "", description: "", tech: "", link: "", image: "" };

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem("faiz-admin") === "1") setAuthed(true);
    setProjects(loadProjects());
  }, []);

  async function login(e) {
    e.preventDefault();
    const res = await fetch("/api/admin-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      sessionStorage.setItem("faiz-admin", "1");
      setAuthed(true);
      setError("");
    } else {
      setError("Wrong password.");
    }
  }

  function persist(next, msg) {
    setProjects(next);
    saveProjects(next);
    setNotice(msg);
  }

  function handleImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }));
    reader.readAsDataURL(file);
  }

  function submit(e) {
    e.preventDefault();
    const project = {
      id: editingId || Date.now().toString(),
      title: form.title.trim(),
      category: form.category.trim() || "Project",
      description: form.description.trim(),
      tech: form.tech.split(",").map((t) => t.trim()).filter(Boolean),
      link: form.link.trim(),
      image: form.image
    };
    if (!project.title) return;
    if (editingId) {
      persist(projects.map((p) => (p.id === editingId ? project : p)), "Project updated.");
    } else {
      persist([project, ...projects], "Project added. It now appears on the homepage.");
    }
    setForm(empty);
    setEditingId(null);
  }

  function edit(p) {
    setEditingId(p.id);
    setForm({ ...p, tech: (p.tech || []).join(", ") });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id) {
    if (!confirm("Delete this project?")) return;
    persist(projects.filter((p) => p.id !== id), "Project deleted.");
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "faiz-projects.json";
    a.click();
  }

  if (!authed) {
    return (
      <main className="admin-wrap">
        <h1>Admin Login</h1>
        <p className="sub">Enter the admin password to manage your projects.</p>
        {error && <div className="error">{error}</div>}
        <form className="card" onSubmit={login}>
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
          <div className="row">
            <button className="btn btn-primary" type="submit">Login</button>
            <a className="btn btn-ghost" href="/">← Back to site</a>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-wrap">
      <h1>Projects Dashboard</h1>
      <p className="sub">Add, edit, and delete the projects shown on faiz.cc. Changes save in this browser; use Export to back them up.</p>
      {notice && <div className="notice">{notice}</div>}

      <form className="card" onSubmit={submit}>
        <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
        <label>Title *</label>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="E-Commerce Store for ..." required />
        <label>Category</label>
        <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="E-Commerce / Web Development / Mobile App" />
        <label>Description</label>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What you built, your role, and the result..." />
        <label>Technologies (comma separated)</label>
        <input value={form.tech} onChange={(e) => setForm({ ...form, tech: e.target.value })} placeholder="Laravel, React, MySQL" />
        <label>Project Link</label>
        <input value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://..." />
        <label>Project Image (upload)</label>
        <input type="file" accept="image/*" onChange={handleImage} />
        <label>…or Image URL</label>
        <input value={form.image?.startsWith("data:") ? "" : form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
        {form.image && <img src={form.image} alt="Preview" style={{ width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 12, marginTop: 16 }} />}
        <div className="row">
          <button className="btn btn-primary" type="submit">{editingId ? "Save Changes" : "Add Project"}</button>
          {editingId && <button className="btn btn-ghost" type="button" onClick={() => { setForm(empty); setEditingId(null); }}>Cancel</button>}
        </div>
      </form>

      <div className="card">
        <h2>Your Projects ({projects.length})</h2>
        {projects.map((p) => (
          <div className="admin-project" key={p.id}>
            <div>
              <strong>{p.title}</strong>
              <small>{p.category} · {(p.tech || []).join(", ")}</small>
            </div>
            <div className="row" style={{ marginTop: 0 }}>
              <button className="btn btn-ghost btn-small" onClick={() => edit(p)}>Edit</button>
              <button className="btn btn-danger btn-small" onClick={() => remove(p.id)}>Delete</button>
            </div>
          </div>
        ))}
        <div className="row">
          <button className="btn btn-ghost" onClick={exportJson}>Export Backup (JSON)</button>
          <a className="btn btn-ghost" href="/">View Site</a>
        </div>
      </div>
    </main>
  );
}
