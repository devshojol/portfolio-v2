"use client";

import { AnimatePresence } from "framer-motion";
import Reveal from "@/components/Common/Reveal";
import SectionHeading from "@/components/Common/SectionHeading";
import useV1ContactForm from "@/hooks/useV1ContactForm";
import ContactForm from "./ContactForm";
import ContactLinks from "./ContactLinks";
import ContactSent from "./ContactSent";

/** Contact section: direct links and a form that posts to `/api/contact`, falling back to the visitor's mail client. */
const Contact = () => {
  const { status, setStatus, error, form, setForm, mailtoFallback, submit } = useV1ContactForm();

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-14 sm:py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_100%,#0b2c4433,transparent_70%)]" />

      <div className="container-x">
        <SectionHeading
          index="05"
          title="Let's build something"
          kicker="Looking for React / React Native work — full time or freelance just say hi."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* left: direct links */}
          <ContactLinks />

          {/* right: form */}
          <Reveal direction="left" delay={0.08}>
            <div className="border-line from-surface/60 to-night/40 relative rounded-2xl border bg-linear-to-b p-6 backdrop-blur-sm sm:p-8">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <ContactSent key="sent" onReset={() => setStatus("idle")} />
                ) : (
                  <ContactForm
                    key="form"
                    status={status}
                    error={error}
                    form={form}
                    onFormChange={setForm}
                    onSubmit={submit}
                    onMailtoFallback={mailtoFallback}
                  />
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
