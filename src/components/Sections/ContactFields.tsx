"use client";

import type { ContactFormValues } from "@/hooks/useV1ContactForm";

type ContactFieldsProps = {
  form: ContactFormValues;
  onFormChange: (form: ContactFormValues) => void;
};

const field =
  "w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-[15px] text-ink outline-hidden transition-all duration-300 focus:ring-2 focus:ring-accent/15";

/** Name, email and message inputs of the contact form. */
const ContactFields = ({ form, onFormChange }: ContactFieldsProps) => {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-ink-faint mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase">
            Name
          </label>
          <input
            id="name"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => onFormChange({ ...form, name: e.target.value })}
            placeholder="Your name"
            className={field}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="text-ink-faint mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => onFormChange({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className={field}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-ink-faint mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase">
          Message
        </label>
        <textarea
          id="message"
          required
          minLength={10}
          rows={6}
          value={form.message}
          onChange={(e) => onFormChange({ ...form, message: e.target.value })}
          placeholder="Tell me about the role or project…"
          className={`${field} resize-none`}
        />
      </div>
    </>
  );
};

export default ContactFields;
