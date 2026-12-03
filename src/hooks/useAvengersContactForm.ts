"use client";

import { type FormEvent, useState } from "react";
import { profile } from "@/data/portfolio";

export type ContactStatus = "idle" | "sending" | "sent" | "error";

export type ContactForm = { name: string; email: string; message: string; company: string };

/** Contact form state for the Avengers comms section: posts to `/api/contact`, with a mailto fallback. */
const useAvengersContactForm = () => {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });

  /* Same contract as the home page form: the API answers `configured: false`
     when no mail provider key is set, and we hand off to the mail client. */
  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "", company: "" });
        return;
      }
      if (data.configured === false) {
        mailtoFallback();
        setStatus("sent");
        return;
      }
      setError(data.error ?? "Couldn't send that. Try again?");
      setStatus("error");
    } catch {
      setError("Network hiccup. Try again, or email me directly.");
      setStatus("error");
    }
  };

  return { status, error, form, setForm, submit };
};

export default useAvengersContactForm;
