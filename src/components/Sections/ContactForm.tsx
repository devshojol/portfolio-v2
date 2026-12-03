"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import type { ContactFormValues, ContactStatus } from "@/hooks/useV1ContactForm";
import ContactFields from "./ContactFields";
import ContactSubmitButton from "./ContactSubmitButton";

type ContactFormProps = {
  status: ContactStatus;
  error: string;
  form: ContactFormValues;
  onFormChange: (form: ContactFormValues) => void;
  onSubmit: (e: React.FormEvent) => void;
  onMailtoFallback: () => void;
};

/** The contact form itself: honeypot, fields, error message with a mail fallback, and the submit button. */
const ContactForm = ({ status, error, form, onFormChange, onSubmit, onMailtoFallback }: ContactFormProps) => {
  return (
    <motion.form
      key="form"
      onSubmit={onSubmit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4">
      {/* honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        value={form.company}
        onChange={(e) => onFormChange({ ...form, company: e.target.value })}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <ContactFields form={form} onFormChange={onFormChange} />

      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[13px] text-red-300">
          {error}{" "}
          <button type="button" onClick={onMailtoFallback} className="underline">
            Email me directly
          </button>
        </motion.p>
      )}

      <ContactSubmitButton isSending={status === "sending"} />

      <p className="text-ink-faint text-center text-[12px]">
        Or email{" "}
        <a href={`mailto:${profile.email}`} className="text-ink-dim hover:text-accent">
          {profile.email}
        </a>
      </p>
    </motion.form>
  );
};

export default ContactForm;
