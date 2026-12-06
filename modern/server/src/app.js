import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "systemx-crm-api" }));

app.get("/api/leads", (_req, res) => {
  const leads = db.prepare("SELECT * FROM leads ORDER BY created_at DESC, id DESC").all();
  res.json({ items: leads });
});

app.post("/api/leads", (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const company = String(req.body.company || "").trim();
  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: "Name must contain 2 to 100 characters." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }
  if (company.length > 160) {
    return res.status(400).json({ error: "Company must be 160 characters or fewer." });
  }
  const result = db.prepare(
    "INSERT INTO leads (name, email, company) VALUES (?, ?, ?)"
  ).run(name, email, company);
  const lead = db.prepare("SELECT * FROM leads WHERE id = ?").get(result.lastInsertRowid);
  return res.status(201).json(lead);
});

app.patch("/api/leads/:id", (req, res) => {
  const id = Number(req.params.id);
  const status = String(req.body.status || "");
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: "Invalid lead ID." });
  if (!["new", "contacted", "qualified", "lost"].includes(status)) {
    return res.status(400).json({ error: "Unsupported lead status." });
  }
  const result = db.prepare(
    "UPDATE leads SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
  ).run(status, id);
  if (!result.changes) return res.status(404).json({ error: "Lead not found." });
  return res.json(db.prepare("SELECT * FROM leads WHERE id = ?").get(id));
});

app.delete("/api/leads/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: "Invalid lead ID." });
  const result = db.prepare("DELETE FROM leads WHERE id = ?").run(id);
  if (!result.changes) return res.status(404).json({ error: "Lead not found." });
  return res.status(204).end();
});

export default app;
