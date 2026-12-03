import { type FormEvent } from "react";
import { type ContactForm, type ContactStatus } from "@/hooks/useAvengersContactForm";

/** Transmission form of the Avengers comms section: honeypot, name, email, message and the send status. */
const AvCommsForm = ({
  form,
  status,
  error,
  onChange,
  onSubmit,
}: {
  form: ContactForm;
  status: ContactStatus;
  error: string;
  onChange: (form: ContactForm) => void;
  onSubmit: (e: FormEvent) => void;
}) => {
  const field =
    "w-full border border-white/12 bg-[#04070a]/70 px-3.5 py-2.5 text-[14px] text-(--paper) outline-hidden transition-colors duration-300 placeholder:text-(--paper-dim)/60 focus:border-(--gamma)/70";

  return (
    <form onSubmit={onSubmit} data-av-up className="av-panel av-bracket space-y-3 p-4 sm:p-6">
      {/* honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        value={form.company}
        onChange={(e) => onChange({ ...form, company: e.target.value })}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="av-mono text-[9px] tracking-[0.24em] text-(--paper-dim) uppercase">Name</span>
          <input
            required
            className={`${field} mt-1.5`}
            value={form.name}
            onChange={(e) => onChange({ ...form, name: e.target.value })}
            placeholder="Who's calling"
          />
        </label>
        <label className="block">
          <span className="av-mono text-[9px] tracking-[0.24em] text-(--paper-dim) uppercase">Email</span>
          <input
            required
            type="email"
            className={`${field} mt-1.5`}
            value={form.email}
            onChange={(e) => onChange({ ...form, email: e.target.value })}
            placeholder="you@somewhere.com"
          />
        </label>
      </div>

      <label className="block">
        <span className="av-mono text-[9px] tracking-[0.24em] text-(--paper-dim) uppercase">Message</span>
        <textarea
          required
          rows={3}
          className={`${field} mt-1.5 h-20 resize-none sm:h-auto`}
          value={form.message}
          onChange={(e) => onChange({ ...form, message: e.target.value })}
          placeholder="What are we building?"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="av-mono border border-(--gamma)/70 bg-(--gamma)/12 px-5 py-2.5 text-[11px] tracking-[0.24em] text-(--gamma-soft) uppercase transition-all duration-300 hover:bg-(--gamma) hover:text-[#04070a] disabled:opacity-50">
          {status === "sending" ? "Transmitting…" : "Send transmission"}
        </button>

        {status === "sent" && (
          <span className="av-mono text-[10px] tracking-[0.2em] text-(--gamma) uppercase">
            Received — I&apos;ll reply soon
          </span>
        )}
        {status === "error" && (
          <span className="av-mono text-[10px] tracking-[0.2em] text-(--alert) uppercase">{error}</span>
        )}
      </div>
    </form>
  );
};

export default AvCommsForm;
