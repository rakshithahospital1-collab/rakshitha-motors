/**
 * Lead capture + attribution + analytics events.
 *
 * Production: set VITE_LEADS_ENDPOINT to an endpoint (e.g. a Supabase Edge Function or n8n webhook)
 * that stores the lead and sends a WhatsApp alert to the sales team.
 * Demo (no endpoint): leads are saved in this browser so the /admin/leads dashboard can show them.
 *
 * Analytics: events go to window.dataLayer (GA4 / Google Tag Manager) and Meta Pixel (fbq) when present.
 */

export type LeadKind = "testRide" | "service" | "exchange" | "finance" | "contact" | "price" | "callback";
export type LeadStatus = "new" | "contacted" | "testRide" | "booked" | "delivered" | "lost";

export type Attribution = {
  source: string;
  medium: string;
  campaign: string;
  content?: string | undefined;
  term?: string | undefined;
  referrer: string;
  landingPage: string;
  firstSeen: string;
};

export type Lead = {
  id: string;
  kind: LeadKind;
  name: string;
  mobile: string;
  model?: string | undefined;
  details: Record<string, string>;
  attribution: Attribution;
  status: LeadStatus;
  createdAt: string;
  demo?: boolean;
};

const ATTR_KEY = "rk_attribution";
const LEADS_KEY = "rk_leads";

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

function safeStorage(kind: "local" | "session"): Storage | null {
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

/** Call once per page load. Keeps the first touch (where the visitor originally came from). */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const store = safeStorage("local");
  if (store?.getItem(ATTR_KEY)) return;

  const params = new URLSearchParams(window.location.search);
  const referrer = document.referrer;
  let source = params.get("utm_source") ?? "";
  let medium = params.get("utm_medium") ?? "";
  if (!source) {
    if (params.get("gclid")) {
      source = "google";
      medium = "cpc";
    } else if (params.get("fbclid")) {
      source = "facebook";
      medium = "social";
    } else if (referrer) {
      const host = new URL(referrer).hostname.replace(/^www\./, "");
      source = host.includes("google") ? "google" : host.includes("instagram") ? "instagram" : host.includes("facebook") ? "facebook" : host;
      medium = host.includes("google") ? "organic" : "referral";
    } else {
      source = "direct";
      medium = "none";
    }
  }

  const attribution: Attribution = {
    source,
    medium,
    campaign: params.get("utm_campaign") ?? "",
    content: params.get("utm_content") ?? undefined,
    term: params.get("utm_term") ?? undefined,
    referrer,
    landingPage: window.location.pathname,
    firstSeen: new Date().toISOString(),
  };
  store?.setItem(ATTR_KEY, JSON.stringify(attribution));
}

export function getAttribution(): Attribution {
  const fallback: Attribution = {
    source: "direct",
    medium: "none",
    campaign: "",
    referrer: "",
    landingPage: "/",
    firstSeen: new Date().toISOString(),
  };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = safeStorage("local")?.getItem(ATTR_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : fallback;
  } catch {
    return fallback;
  }
}

/** Fire an analytics event to GA4 (dataLayer) and Meta Pixel. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });

  if (typeof window.fbq === "function") {
    const standard: Record<string, string> = {
      generate_lead: "Lead",
      book_test_ride: "Schedule",
      contact_call: "Contact",
      contact_whatsapp: "Contact",
      find_location: "FindLocation",
      view_model: "ViewContent",
    };
    const name = standard[event];
    if (name) window.fbq("track", name, params);
    else window.fbq("trackCustom", event, params);
  }
}

function readLeads(): Lead[] {
  try {
    const raw = safeStorage("local")?.getItem(LEADS_KEY);
    return raw ? (JSON.parse(raw) as Lead[]) : [];
  } catch {
    return [];
  }
}

export async function submitLead(input: {
  kind: LeadKind;
  name: string;
  mobile: string;
  model?: string | undefined;
  details?: Record<string, string>;
}): Promise<Lead> {
  const lead: Lead = {
    id: `L${Date.now().toString(36).toUpperCase()}`,
    kind: input.kind,
    name: input.name,
    mobile: input.mobile,
    model: input.model,
    details: input.details ?? {},
    attribution: getAttribution(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  const endpoint = import.meta.env["VITE_LEADS_ENDPOINT"] as string | undefined;
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!response.ok) throw new Error("Could not save your request. Please call us instead.");
  } else {
    const store = safeStorage("local");
    store?.setItem(LEADS_KEY, JSON.stringify([lead, ...readLeads()].slice(0, 200)));
  }

  track("generate_lead", {
    lead_type: input.kind,
    model: input.model ?? "",
    source: lead.attribution.source,
    medium: lead.attribution.medium,
    campaign: lead.attribution.campaign,
  });
  if (input.kind === "testRide") track("book_test_ride", { model: input.model ?? "" });

  return lead;
}

export function getStoredLeads(): Lead[] {
  return typeof window === "undefined" ? [] : readLeads();
}

export function updateStoredLeadStatus(id: string, status: LeadStatus) {
  const store = safeStorage("local");
  if (!store) return;
  store.setItem(LEADS_KEY, JSON.stringify(readLeads().map((lead) => (lead.id === id ? { ...lead, status } : lead))));
}
