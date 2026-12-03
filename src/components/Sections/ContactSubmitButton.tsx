/** Submit button of the contact form, showing a spinner while the message is sending. */
const ContactSubmitButton = ({ isSending }: { isSending: boolean }) => {
  return (
    <button
      type="submit"
      disabled={isSending}
      className="group from-accent to-sky relative w-full overflow-hidden rounded-xl bg-linear-to-r px-6 py-3.5 text-sm font-semibold text-[#03151c] transition-all duration-300 hover:shadow-[0_0_36px_-10px_#22d3ee] disabled:opacity-60">
      <span className="relative z-10 inline-flex items-center gap-2">
        {isSending ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#03151c]/30 border-t-[#03151c]" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <svg
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </>
        )}
      </span>
      <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0" />
    </button>
  );
};

export default ContactSubmitButton;
