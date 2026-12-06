import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Download, LockKeyhole, Phone } from "lucide-react";

import { RakshithaLogo } from "@/components/brand";
import { demoLeads } from "@/data/dealer";
import { getStoredLeads, updateStoredLeadStatus, type LeadKind, type LeadStatus } from "@/lib/leads";

type Row = {
  id: string;
  kind: LeadKind;
  name: string;
  mobile: string;
  model: string;
  source: string;
  medium: string;
  status: LeadStatus;
  createdAt: number;
  demo: boolean;
};

const stages: { key: LeadStatus; label: string }[] = [
  { key: "new", label: "New" },
  { key: "contacted", label: "Contacted" },
  { key: "testRide", label: "Test ride" },
  { key: "booked", label: "Booked" },
  { key: "delivered", label: "Delivered" },
];

const kindLabel: Record<LeadKind, string> = {
  testRide: "Test ride",
  service: "Service",
  exchange: "Exchange",
  finance: "Finance",
  contact: "Enquiry",
  price: "Price request",
  callback: "Call back",
};

function ago(ts: number) {
  const mins = Math.max(1, Math.round((Date.now() - ts) / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  return hours < 24 ? `${hours}h ago` : `${Math.round(hours / 24)}d ago`;
}

export function LeadsDashboard() {
  const [rows, setRows] = useState<Row[]>([]);

  function load() {
    const stored: Row[] = getStoredLeads().map((lead) => ({
      id: lead.id,
      kind: lead.kind,
      name: lead.name,
      mobile: lead.mobile,
      model: lead.model ?? "",
      source: lead.attribution.source,
      medium: lead.attribution.medium,
      status: lead.status,
      createdAt: new Date(lead.createdAt).getTime(),
      demo: false,
    }));
    const demo: Row[] = demoLeads.map((lead) => ({
      id: lead.id,
      kind: lead.kind as LeadKind,
      name: lead.name,
      mobile: lead.mobile,
      model: lead.model,
      source: lead.source,
      medium: lead.medium,
      status: lead.status as LeadStatus,
      createdAt: Date.now() - lead.hoursAgo * 3600000,
      demo: true,
    }));
    setRows([...stored, ...demo].sort((a, b) => b.createdAt - a.createdAt));
  }

  useEffect(load, []);

  const stats = useMemo(() => {
    const total = rows.length;
    const won = rows.filter((r) => r.status === "delivered" || r.status === "booked").length;
    const fresh = rows.filter((r) => r.status === "new").length;
    const bySource = new Map<string, number>();
    rows.forEach((r) => bySource.set(r.source, (bySource.get(r.source) ?? 0) + 1));
    const sources = [...bySource.entries()].sort((a, b) => b[1] - a[1]);
    const byModel = new Map<string, number>();
    rows.filter((r) => r.model).forEach((r) => byModel.set(r.model, (byModel.get(r.model) ?? 0) + 1));
    const models = [...byModel.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    return { total, won, fresh, conversion: total ? Math.round((won / total) * 100) : 0, sources, models };
  }, [rows]);

  function move(row: Row, status: LeadStatus) {
    if (!row.demo) updateStoredLeadStatus(row.id, status);
    setRows((current) => current.map((r) => (r.id === row.id ? { ...r, status } : r)));
  }

  function exportCsv() {
    const header = ["id", "type", "name", "mobile", "model", "source", "medium", "status", "created"];
    const lines = rows.map((r) =>
      [r.id, kindLabel[r.kind], r.name, r.mobile, r.model, r.source, r.medium, r.status, new Date(r.createdAt).toISOString()]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "rakshitha-leads.csv";
    a.click();
  }

  const maxSource = Math.max(1, ...stats.sources.map(([, n]) => n));

  return (
    <div className="rk-admin">
      <header className="rk-admin__bar">
        <Link to="/" className="rk-admin__brand">
          <RakshithaLogo tone="light" />
          <span>Leads</span>
        </Link>
        <p className="rk-admin__lock">
          <LockKeyhole aria-hidden="true" /> Demo view — in production this page sits behind a staff login
        </p>
      </header>

      <main className="rk-admin__main">
        <div className="rk-admin__head">
          <div>
            <h1>Sales pipeline</h1>
            <p>Every enquiry from the website, with where it came from. Rows marked DEMO are sample data.</p>
          </div>
          <button type="button" className="rk-btn rk-btn--outline" onClick={exportCsv}>
            <Download aria-hidden="true" /> Export CSV
          </button>
        </div>

        <section className="rk-kpis" aria-label="Summary">
          <div><span>Total leads</span><strong>{stats.total}</strong></div>
          <div><span>Waiting for a call</span><strong className="is-alert">{stats.fresh}</strong></div>
          <div><span>Booked / delivered</span><strong>{stats.won}</strong></div>
          <div><span>Conversion</span><strong>{stats.conversion}%</strong></div>
        </section>

        <div className="rk-admin__split">
          <section className="rk-panel">
            <h2>Leads by source</h2>
            <ul className="rk-bars">
              {stats.sources.map(([source, count]) => (
                <li key={source}>
                  <span>{source}</span>
                  <span className="rk-bars__track"><span style={{ width: `${(count / maxSource) * 100}%` }} /></span>
                  <strong>{count}</strong>
                </li>
              ))}
            </ul>
          </section>
          <section className="rk-panel">
            <h2>Most requested models</h2>
            <ol className="rk-toplist">
              {stats.models.map(([model, count]) => (
                <li key={model}><span>{model}</span><strong>{count}</strong></li>
              ))}
            </ol>
          </section>
        </div>

        <section className="rk-board" aria-label="Pipeline">
          {stages.map((stage) => {
            const items = rows.filter((r) => r.status === stage.key);
            return (
              <div className="rk-board__col" key={stage.key}>
                <h3>
                  {stage.label} <span>{items.length}</span>
                </h3>
                {items.map((r) => (
                  <article className="rk-lead" key={r.id}>
                    <header>
                      <span className={`rk-lead__kind rk-lead__kind--${r.kind}`}>{kindLabel[r.kind]}</span>
                      {r.demo ? <span className="rk-lead__demo">Demo</span> : <span className="rk-lead__live">Live</span>}
                    </header>
                    <strong>{r.name}</strong>
                    {r.model ? <p>{r.model}</p> : null}
                    <p className="rk-lead__meta">
                      {r.source} / {r.medium} · {ago(r.createdAt)}
                    </p>
                    <footer>
                      <a href={`tel:${r.mobile.replace(/\s/g, "")}`} aria-label={`Call ${r.name}`}><Phone aria-hidden="true" /> {r.mobile}</a>
                      <select value={r.status} onChange={(e) => move(r, e.target.value as LeadStatus)} aria-label="Move to stage">
                        {stages.map((s) => (
                          <option key={s.key} value={s.key}>{s.label}</option>
                        ))}
                        <option value="lost">Lost</option>
                      </select>
                    </footer>
                  </article>
                ))}
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
