"use client";

import Magnetic from "@/components/Common/Magnetic";
import Reveal from "@/components/Common/Reveal";
import { profile, socials } from "@/data/portfolio";

/** Left column of the contact section: email, phone, location, social links and the résumé download. */
const ContactLinks = () => {
  return (
    <div className="space-y-8">
      <Reveal>
        <a
          href={`mailto:${profile.email}`}
          className="group text-ink hover:text-accent block text-2xl font-medium tracking-tight transition-colors duration-300 sm:text-3xl">
          {profile.email}
          <span className="bg-accent mt-2 block h-px w-0 transition-all duration-500 group-hover:w-full" />
        </a>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="space-y-3">
          <a
            href={`tel:${profile.phoneHref}`}
            className="text-ink-dim hover:text-accent block font-mono text-[15px] transition-colors">
            {profile.phone}
          </a>
          <p className="text-ink-faint text-[14px]">{profile.location}</p>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="flex flex-wrap gap-2.5">
          {socials.map((s) => (
            <Magnetic key={s.label} strength={0.2}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="border-line text-ink-dim hover:border-accent/50 hover:text-accent inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-all duration-300">
                {s.label}
              </a>
            </Magnetic>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.18}>
        <a
          href={profile.resumeUrl}
          download
          className="group border-line-strong text-ink-dim hover:border-ink-dim hover:text-ink inline-flex items-center gap-2.5 border-b pb-2 text-[15px] transition-colors duration-300">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download résumé
          <span className="text-ink-faint text-[12px]">PDF</span>
        </a>
      </Reveal>
    </div>
  );
};

export default ContactLinks;
