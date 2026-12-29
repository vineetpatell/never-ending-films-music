import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  ContactForm,
  buildContactMailto,
  validateContactForm,
} from "@/components/contact/ContactForm";
import { CONTACT_EMAIL, WHATSAPP_LINK, WHATSAPP_MESSAGE } from "@/lib/site-config";

describe("Contact form", () => {
  it("requires the mandatory fields", () => {
    const errors = validateContactForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    expect(errors).toEqual({
      name: "Please enter your full name.",
      email: "Please enter your email address.",
      subject: "Please add a subject.",
      message: "Please write a message.",
    });
  });

  it("validates email format and accepts an optional phone number", () => {
    const base = {
      name: "Asha Rao",
      email: "not-an-email",
      phone: "",
      subject: "Music collaboration",
      message: "I would love to work with Never Ending Films.",
    };

    expect(validateContactForm(base)).toEqual({
      email: "Please enter a valid email address.",
    });
    expect(validateContactForm({ ...base, email: "asha@example.com" })).toEqual({});
  });

  it("builds a mailto fallback addressed to the official inbox", () => {
    const mailto = buildContactMailto({
      name: "Asha Rao",
      email: "asha@example.com",
      phone: "+91 90000 00000",
      subject: "Film project",
      message: "Let's create something that lasts.",
    });

    expect(mailto.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true);
    expect(mailto).toContain(encodeURIComponent("Film project"));
    expect(mailto).toContain(encodeURIComponent("Let's create something that lasts."));
    expect(mailto).toContain(encodeURIComponent("Phone: +91 90000 00000"));
  });

  it("shows accessible validation errors when submitted empty", () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.getByText("Please enter your full name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();
    expect(screen.getByText("Please add a subject.")).toBeInTheDocument();
    expect(screen.getByText("Please write a message.")).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute("aria-invalid", "true");
  });

  it("uses the prefilled encoded WhatsApp link", () => {
    expect(WHATSAPP_LINK).toBe(
      `https://wa.me/919406556785?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    );
  });
});
