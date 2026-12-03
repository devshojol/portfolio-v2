"use client";

import { motion } from "framer-motion";

/** Success state of the contact form, with a button to send another message. */
const ContactSent = ({ onReset }: { onReset: () => void }) => {
  return (
    <motion.div
      key="sent"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-95 flex-col items-center justify-center text-center">
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 14,
        }}
        className="border-accent/40 bg-accent/10 text-accent grid h-14 w-14 place-items-center rounded-full border">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </motion.span>
      <h3 className="text-ink mt-5 text-xl font-medium">Message on its way</h3>
      <p className="text-ink-dim mt-2 max-w-xs text-[14px]">
        Thanks for reaching out — I&apos;ll get back to you soon.
      </p>
      <button onClick={onReset} className="text-accent mt-6 text-[13px] underline-offset-4 hover:underline">
        Send another
      </button>
    </motion.div>
  );
};

export default ContactSent;
