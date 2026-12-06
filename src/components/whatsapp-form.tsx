import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { leadForms, leadSchemas, pageCopy, siteInfo, type LeadFormKind, type LeadFormValues } from "@/data/site";
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { submitLead, track, type Lead, type LeadKind } from "@/lib/leads";

type WhatsAppFormProps = {
  kind: LeadFormKind;
  initialValues?: Partial<LeadFormValues>;
  compact?: boolean;
};

export function WhatsAppForm({ kind, initialValues, compact = false }: WhatsAppFormProps) {
  const form = leadForms[kind];
  const [values, setValues] = useState<LeadFormValues>(() =>
    Object.fromEntries(form.fields.map((field) => [field.name, initialValues?.[field.name] ?? ""])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState<Lead | null>(null);

  function updateField(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!(name in current)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = leadSchemas[kind].safeParse(values);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setStatus(pageCopy.form.submitError);
      return;
    }

    setErrors({});
    const validatedValues = result.data as Record<string, string>;
    const leadKind: LeadKind = (["testRide", "service", "exchange", "finance", "contact"] as const).includes(kind as never)
      ? (kind as LeadKind)
      : kind === "pickup"
        ? "service"
        : "contact";
    const { name = "", mobile = "", vehicle = "", ...rest } = validatedValues;
    setSubmitting(true);
    submitLead({ kind: leadKind, name, mobile, model: vehicle || rest["model"] || undefined, details: rest })
      .then((lead) => {
        setSaved(lead);
        setStatus("");
      })
      .catch((error: unknown) => setStatus(error instanceof Error ? error.message : pageCopy.form.submitError))
      .finally(() => setSubmitting(false));
  }

  function whatsappContinueLink() {
    const localNumber = siteInfo.whatsappNumber.replace(/\D/g, "");
    if (!localNumber) return null;
    const recipient = localNumber.startsWith("91") && localNumber.length === 12 ? localNumber : `91${localNumber}`;
    const messageLines = [
      `${siteInfo.name} — ${form.title}`,
      ...form.fields
        .map((field) => ({ label: field.label, value: values[field.name] }))
        .filter((item) => typeof item.value === "string" && item.value.trim().length > 0)
        .map((item) => `${item.label}: ${item.value}`),
    ];
    return `https://wa.me/${recipient}?text=${encodeURIComponent(messageLines.join("\n"))}`;
  }

  if (saved) {
    const wa = whatsappContinueLink();
    const phone = siteInfo.phone.replace(/[^\d+]/g, "");
    return (
      <div className="lead-success" role="status">
        <CheckCircle2 aria-hidden="true" className="lead-success__icon" />
        <h3>Thanks, {saved.name.split(" ")[0]}! Request received.</h3>
        <p>
          Our team will call you on <strong>{saved.mobile}</strong> shortly during showroom hours.
          Reference: <strong>{saved.id}</strong>
        </p>
        <div className="lead-success__actions">
          {wa ? (
            <a className="rk-btn rk-btn--solid" href={wa} target="_blank" rel="noreferrer" onClick={() => track("contact_whatsapp", { from: "lead_success" })}>
              <MessageCircle aria-hidden="true" /> Continue on WhatsApp
            </a>
          ) : null}
          {phone ? (
            <a className="rk-btn rk-btn--outline" href={`tel:${phone}`} onClick={() => track("contact_call", { from: "lead_success" })}>
              <Phone aria-hidden="true" /> Call now
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <form className={`lead-form${compact ? " lead-form--compact" : ""}`} onSubmit={handleSubmit} noValidate>
      <div className="lead-form__fields">
        {form.fields.map((field) => {
          const id = `${kind}-${field.name}`;
          const error = errors[field.name];
          const descriptionId = error ? `${id}-error` : undefined;
          return (
            <div className={`form-field${field.type === "textarea" ? " form-field--wide" : ""}`} key={field.name}>
              <Label className="form-label" htmlFor={id}>
                {field.label}
                {field.required ? <span className="form-required" aria-hidden="true">*</span> : null}
              </Label>
              {field.type === "select" ? (
                <Select value={values[field.name] ?? ""} onValueChange={(value) => updateField(field.name, value)}>
                  <SelectTrigger id={id} className="form-input" aria-invalid={Boolean(error)} aria-describedby={descriptionId}>
                    <SelectValue placeholder={field.placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {(field.options ?? []).map((option) => (
                      <SelectItem key={option} value={option}>{option}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === "textarea" ? (
                <Textarea
                  id={id}
                  className="form-input form-textarea"
                  value={values[field.name] ?? ""}
                  placeholder={field.placeholder}
                  onChange={(event) => updateField(field.name, event.currentTarget.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={descriptionId}
                  {...(field.maxLength !== undefined ? { maxLength: field.maxLength } : {})}
                  {...(field.required ? { required: true } : {})}
                />
              ) : (
                <Input
                  id={id}
                  className="form-input"
                  type={field.type}
                  value={values[field.name] ?? ""}
                  placeholder={field.placeholder}
                  onChange={(event) => updateField(field.name, event.currentTarget.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={descriptionId}
                  autoComplete={field.name === "name" ? "name" : field.name === "mobile" ? "tel-national" : "off"}
                  inputMode={field.name === "mobile" ? "numeric" : undefined}
                  {...(field.maxLength !== undefined ? { maxLength: field.maxLength } : {})}
                  {...(field.min !== undefined ? { min: field.min } : {})}
                  {...(field.max !== undefined ? { max: field.max } : {})}
                  {...(field.required ? { required: true } : {})}
                />
              )}
              {error ? <p className="form-error" id={`${id}-error`}>{error}</p> : null}
            </div>
          );
        })}
      </div>
      <Button className="form-submit" type="submit" disabled={submitting}>
        {submitting ? "Sending…" : form.button}
        <ArrowUpRight aria-hidden="true" />
      </Button>
      {status ? <p className="form-status" role="status">{status}</p> : null}
    </form>
  );
}