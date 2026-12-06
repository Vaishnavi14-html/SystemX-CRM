import { useEffect, useState } from "react";

const statuses = ["new", "contacted", "qualified", "lost"];

export default function App() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadLeads() {
    setLoading(true);
    try {
      const response = await fetch("/api/leads");
      if (!response.ok) throw new Error("Unable to load leads.");
      const data = await response.json();
      setLeads(data.items);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadLeads(); }, []);

  async function createLead(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to create lead.");
      setForm({ name: "", email: "", company: "" });
      await loadLeads();
    } catch (err) { setError(err.message); }
  }

  async function updateStatus(id, status) {
    const response = await fetch(`/api/leads/${id}`, {
      method: "PATCH", headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Unable to update lead.");
      return;
    }
    await loadLeads();
  }

  async function deleteLead(id) {
    if (!window.confirm("Delete this lead?")) return;
    const response = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (!response.ok) { setError("Unable to delete lead."); return; }
    await loadLeads();
  }

  return <main className="shell">
    <header className="topbar">
      <div><p className="eyebrow">CUSTOMER RELATIONSHIP MANAGEMENT</p><h1>SystemX CRM</h1></div>
      <span className="environment">Local demo</span>
    </header>
    <section className="summary">
      <div><span>Total leads</span><strong>{leads.length}</strong></div>
      <div><span>Qualified</span><strong>{leads.filter(x => x.status === "qualified").length}</strong></div>
      <div><span>New</span><strong>{leads.filter(x => x.status === "new").length}</strong></div>
    </section>
    {error && <p className="error" role="alert">{error}</p>}
    <section className="panel">
      <h2>Add a lead</h2>
      <form className="lead-form" onSubmit={createLead}>
        <label>Name<input required minLength="2" maxLength="100" value={form.name} onChange={e => setForm({...form, name:e.target.value})} /></label>
        <label>Email<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} /></label>
        <label>Company<input maxLength="160" value={form.company} onChange={e => setForm({...form, company:e.target.value})} /></label>
        <button type="submit">Create lead</button>
      </form>
    </section>
    <section className="panel">
      <div className="section-heading"><h2>Lead pipeline</h2><button className="secondary" onClick={loadLeads}>Refresh</button></div>
      {loading ? <p>Loading leads…</p> : leads.length === 0 ? <p className="muted">No leads yet. Add your first lead above.</p> :
        <div className="table-wrap"><table><thead><tr><th>Contact</th><th>Company</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>{leads.map(lead => <tr key={lead.id}>
            <td><strong>{lead.name}</strong><small>{lead.email}</small></td><td>{lead.company || "—"}</td>
            <td><select aria-label={`Status for ${lead.name}`} value={lead.status} onChange={e => updateStatus(lead.id,e.target.value)}>{statuses.map(s => <option key={s} value={s}>{s}</option>)}</select></td>
            <td>{new Date(lead.created_at + "Z").toLocaleDateString()}</td>
            <td><button className="danger" onClick={() => deleteLead(lead.id)}>Delete</button></td>
          </tr>)}</tbody></table></div>}
    </section>
    <footer>SystemX CRM · React UI · Express API · SQLite demo database</footer>
  </main>;
}
