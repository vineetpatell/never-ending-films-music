import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { CONTACT_EMAIL } from "@/lib/site-config";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; mailto: string }
  | { status: "error"; mailto: string };

const FIELD_ORDER: (keyof ContactFormValues)[] = ["name", "email", "phone", "subject", "message"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,}$/;

const EMPTY_VALUES: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Please enter your full name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "Please enter a valid phone number, or leave this field blank.";
  }

  if (!subject) {
    errors.subject = "Please add a subject.";
  }

  if (!message) {
    errors.message = "Please write a message.";
  }

  return errors;
}

export function buildContactMailto(values: ContactFormValues): string {
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || "Not provided"}`,
    "",
    values.message.trim(),
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  const isSubmitting = submitState.status === "loading";

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (submitState.status !== "idle") {
      setSubmitState({ status: "idle" });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState({ status: "idle" });
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        const fieldId = `contact-${firstInvalid}`;
        formRef.current?.querySelector<HTMLElement>(`#${fieldId}`)?.focus();
      }
      return;
    }

    setSubmitState({ status: "loading" });
    const mailto = buildContactMailto(values);

    await new Promise((resolve) => window.setTimeout(resolve, 350));

    try {
      window.location.href = mailto;
      setSubmitState({ status: "success", mailto });
    } catch {
      setSubmitState({ status: "error", mailto });
    }
  };

  return (
    <form
      ref={formRef}
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="contact-name">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p className="form-error" id="contact-name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p className="form-error" id="contact-email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone">Phone Number (optional)</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          />
          {errors.phone && (
            <p className="form-error" id="contact-phone-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-subject">
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={(event) => updateField("subject", event.target.value)}
            aria-invalid={errors.subject ? "true" : "false"}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          />
          {errors.subject && (
            <p className="form-error" id="contact-subject-error">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="contact-message">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && (
            <p className="form-error" id="contact-message-error">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="form-spinner" aria-hidden="true" size={15} />
              Preparing Email...
            </>
          ) : (
            <>
              Send Message
              <Send aria-hidden="true" size={14} />
            </>
          )}
        </button>
        <p className="form-note">
          Submitting opens your email app with your message addressed to {CONTACT_EMAIL}. Nothing is
          sent automatically until you press send there.
        </p>
      </div>

      <div aria-live="polite" aria-atomic="true">
        {submitState.status === "success" && (
          <div className="form-status form-status--success">
            <CheckCircle2 aria-hidden="true" size={18} />
            <div>
              <p>
                Your email app should now open with your message ready to send. Please review it and
                press send there.
              </p>
              <a href={submitState.mailto}>Open the email draft again</a>
            </div>
          </div>
        )}

        {submitState.status === "error" && (
          <div className="form-status form-status--error" role="alert">
            <AlertCircle aria-hidden="true" size={18} />
            <div>
              <p>
                We couldn&apos;t open your email app automatically. Use the direct email link below
                or email us at {CONTACT_EMAIL}.
              </p>
              <a href={submitState.mailto}>Open the email draft</a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
