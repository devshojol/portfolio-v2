"use client";

import { profile, socials } from "@/data/portfolio";
import useAvengersContactForm from "@/hooks/useAvengersContactForm";
import SectionShell from "../SectionShell";
import AvCommsForm from "./AvCommsForm";

const channels = [
  { k: "Email", v: profile.email, href: `mailto:${profile.email}` },
  { k: "Phone", v: profile.phone, href: `tel:${profile.phoneHref}` },
  { k: "Based", v: profile.location },
];

/** Avengers contact section: direct channels and a form that posts to `/api/contact`, with a mailto fallback. */
const AvComms = () => {
  const { status, error, form, setForm, submit } = useAvengersContactForm();

  return (
    <SectionShell
      id="comms"
      file="05"
      label="Comms"
      title="Open a channel"
      kicker={profile.availability}
      height="h-[230vh]"
      exit={false}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div data-av-side>
          <dl className="space-y-3 sm:space-y-4">
            {channels.map((c) => (
              <div
                key={c.k}
                /* the location repeats the kicker — phones don't need both */
                className={`border-l border-(--gamma)/30 pl-4 ${c.k === "Based" ? "hidden sm:block" : ""}`}>
                <dt className="av-mono text-[9px] tracking-[0.26em] text-(--gamma) uppercase">{c.k}</dt>
                <dd className="mt-1 text-[15px] text-(--paper)">
                  {c.href ? (
                    <a className="transition-colors hover:text-(--gamma-soft)" href={c.href}>
                      {c.v}
                    </a>
                  ) : (
                    c.v
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap gap-2 sm:mt-7">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="av-chip">
                {s.label}
              </a>
            ))}
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="av-chip">
              Résumé ↓
            </a>
          </div>
        </div>

        <AvCommsForm form={form} status={status} error={error} onChange={setForm} onSubmit={submit} />
      </div>
    </SectionShell>
  );
};

export default AvComms;
