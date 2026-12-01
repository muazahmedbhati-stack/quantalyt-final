"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";

interface ContactFormProps {
  initialService?: string;
  isBackendConfigured: boolean;
}

const serviceOptions = [
  { value: "ai-voice-agents", label: "AI Voice Agents" },
  { value: "ai-chatbots", label: "AI Chatbots" },
  { value: "lead-generation", label: "AI Lead Generation" },
  { value: "custom-ai-tools", label: "Custom AI Tools" },
  { value: "multiple", label: "Multiple Services / Advisory" },
];

export function ContactForm({ initialService, isBackendConfigured }: ContactFormProps) {
  const resolvedInitialService = serviceOptions.some((o) => o.value === initialService)
    ? (initialService as string)
    : "ai-voice-agents";

  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [serviceRequired, setServiceRequired] = useState(resolvedInitialService);
  const [projectDescription, setProjectDescription] = useState("");
  const [companyFax, setCompanyFax] = useState(""); // honeypot
  const [startedAt] = useState(() => Date.now());

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    | { type: "idle" }
    | { type: "success"; message: string }
    | { type: "unconfigured"; message: string }
    | { type: "error"; message: string }
  >({ type: "idle" });

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(businessEmail.trim())) {
      errors.businessEmail = "Please enter a valid business email address.";
    }
    if (projectDescription.trim().length < 20) {
      errors.projectDescription =
        "Please provide at least 20 characters describing what you want to build.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState({ type: "idle" });

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          businessEmail,
          companyWebsite,
          serviceRequired,
          projectDescription,
          companyFax,
          startedAt,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          type: "success",
          message: data.message ?? "Your inquiry has been received.",
        });
        setFullName("");
        setBusinessEmail("");
        setCompanyWebsite("");
        setProjectDescription("");
      } else if (data.code === "BACKEND_NOT_CONFIGURED") {
        setSubmitState({
          type: "unconfigured",
          message:
            data.message ??
            "Inquiry backend requires environment configuration before live submissions can be sent.",
        });
      } else {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitState({
          type: "error",
          message: data.message ?? "Unable to send inquiry. Please review the form and retry.",
        });
      }
    } catch {
      setSubmitState({
        type: "error",
        message: "Network interruption prevented submission. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border border-[#24242C] bg-[#101014] p-6 sm:p-8">
      {!isBackendConfigured && (
        <div className="mb-6 flex items-start gap-3 border border-[#24242C] bg-[#050505] p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
          <div className="text-xs leading-relaxed text-[#A1A1AA]">
            <span className="font-medium text-white">Delivery Endpoint Not Yet Configured:</span>{" "}
            Client validation and server spam checks are active. To enable live email or webhook
            delivery, set{" "}
            <code className="font-mono-label text-white">RESEND_API_KEY</code> +{" "}
            <code className="font-mono-label text-white">CONTACT_RECIPIENT_EMAIL</code> or{" "}
            <code className="font-mono-label text-white">CONTACT_WEBHOOK_URL</code> in your
            environment configuration.
          </div>
        </div>
      )}

      {submitState.type === "success" && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 border border-[#8B2CFF] bg-[#050505] p-4"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-white">Inquiry Delivered</p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{submitState.message}</p>
          </div>
        </div>
      )}

      {submitState.type === "unconfigured" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-[#8B2CFF]/70 bg-[#050505] p-4"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-white">
              Server Delivery Environment Not Configured
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{submitState.message}</p>
          </div>
        </div>
      )}

      {submitState.type === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-white/40 bg-[#050505] p-4"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-white">Unable to Submit Inquiry</p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{submitState.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="companyFax">Leave this field empty</label>
          <input
            id="companyFax"
            name="companyFax"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyFax}
            onChange={(e) => setCompanyFax(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-xs font-medium text-white">
              Full Name <span className="text-[#8B2CFF]">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Mercer"
              aria-invalid={Boolean(fieldErrors.fullName)}
              className="mt-2 h-11 w-full border border-[#24242C] bg-[#050505] px-3.5 text-sm text-white placeholder:text-[#71717A]"
            />
            {fieldErrors.fullName && (
              <p className="mt-1.5 text-xs text-white/90">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="businessEmail" className="block text-xs font-medium text-white">
              Business Email <span className="text-[#8B2CFF]">*</span>
            </label>
            <input
              id="businessEmail"
              name="businessEmail"
              type="email"
              required
              autoComplete="email"
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              placeholder="alex@company.com"
              aria-invalid={Boolean(fieldErrors.businessEmail)}
              className="mt-2 h-11 w-full border border-[#24242C] bg-[#050505] px-3.5 text-sm text-white placeholder:text-[#71717A]"
            />
            {fieldErrors.businessEmail && (
              <p className="mt-1.5 text-xs text-white/90">{fieldErrors.businessEmail}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="companyWebsite" className="block text-xs font-medium text-white">
              Company / Website
            </label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              autoComplete="organization"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
              placeholder="Northstar Labs (northstar.com)"
              className="mt-2 h-11 w-full border border-[#24242C] bg-[#050505] px-3.5 text-sm text-white placeholder:text-[#71717A]"
            />
          </div>

          <div>
            <label htmlFor="serviceRequired" className="block text-xs font-medium text-white">
              Service Required <span className="text-[#8B2CFF]">*</span>
            </label>
            <select
              id="serviceRequired"
              name="serviceRequired"
              value={serviceRequired}
              onChange={(e) => setServiceRequired(e.target.value)}
              className="mt-2 h-11 w-full border border-[#24242C] bg-[#050505] px-3.5 text-sm text-white"
            >
              {serviceOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {fieldErrors.serviceRequired && (
              <p className="mt-1.5 text-xs text-white/90">{fieldErrors.serviceRequired}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="projectDescription" className="block text-xs font-medium text-white">
            Project Description <span className="text-[#8B2CFF]">*</span>
          </label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            rows={5}
            required
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Describe the workflow you want to automate, connected systems (CRM, calendar, telephony), and target timeline."
            aria-invalid={Boolean(fieldErrors.projectDescription)}
            className="mt-2 w-full border border-[#24242C] bg-[#050505] p-3.5 text-sm leading-relaxed text-white placeholder:text-[#71717A]"
          />
          {fieldErrors.projectDescription && (
            <p className="mt-1.5 text-xs text-white/90">{fieldErrors.projectDescription}</p>
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#24242C] pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-[#71717A]">
            Protected by server-side validation, rate limiting, and anti-spam checks.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 items-center justify-center gap-2 bg-[#8B2CFF] px-7 text-sm font-medium text-white transition-colors hover:bg-[#5B20FF] disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <span>Send Inquiry</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
