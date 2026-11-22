import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { leadForms, leadSchemas, pageCopy, siteInfo, type LeadFormKind, type LeadFormValues } from "@/data/site";
import { ArrowUpRight } from "lucide-react";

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
    const localNumber = siteInfo.whatsappNumber.replace(/\D/g, "");
    if (!localNumber) {
      setStatus(pageCopy.form.whatsappPending);
      return;
    }

    const recipient = localNumber.startsWith("91") && localNumber.length === 12 ? localNumber : `91${localNumber}`;
    const messageLines = [
      `${siteInfo.name} — ${form.title}`,
      ...form.fields
        .map((field) => ({ label: field.label, value: validatedValues[field.name] }))
        .filter((item) => typeof item.value === "string" && item.value.trim().length > 0)
        .map((item) => `${item.label}: ${item.value}`),
    ];
    const link = `https://wa.me/${recipient}?text=${encodeURIComponent(messageLines.join("\n"))}`;
    window.open(link, "_blank", "noopener,noreferrer");
    setStatus(pageCopy.form.whatsappOpened);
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
      <Button className="form-submit" type="submit">
        {form.button}
        <ArrowUpRight aria-hidden="true" />
      </Button>
      {status ? <p className="form-status" role="status">{status}</p> : null}
    </form>
  );
}