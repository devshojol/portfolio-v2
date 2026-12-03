/**
 * Builds a `useSyncExternalStore` subscribe function for a media query.
 * Shared by the media hooks in `src/hooks` so each query is subscribed the same way.
 */
export const subscribeTo = (query: string) => (onChange: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/** Reads a media query once; only call on the client. */
export const matches = (query: string) => window.matchMedia(query).matches;
