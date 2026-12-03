"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";

export type ContactStatus = "idle" | "sending" | "sent" | "error";

export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
  company: string;
};

/** State and submit logic for the v1 contact form: posts to `/api/contact`, falling back to the visitor's mail client. */
const useV1ContactForm = () => {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [error, setError] = useState<string>("");
  const [form, setForm] = useState<ContactFormValues>({
    name: "",
    email: "",
    message: "",
    company: "",
  });

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: React.FormEvent) => {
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
        // No mail provider key yet — hand off to the visitor's mail client.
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

  return { status, setStatus, error, form, setForm, mailtoFallback, submit };
};

export default useV1ContactForm;
