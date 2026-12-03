"use client";

import Link from "next/link";
import SwapButton from "@/components/V2/SwapButton";
import { wordmark } from "@/data/v2";
import useThemeAccent from "@/hooks/useThemeAccent";

/** Top bar of the standalone case-study page; also restores the visitor's saved accent colour. */
const ProjectPageChrome = () => {
  // The picker lives on the homepage, but its saved choice should colour this page too.
  useThemeAccent();

  return (
    <header className="v2-container flex items-center justify-between pt-6 md:pt-8">
      <Link href="/" className="v2-display text-xl text-white md:text-2xl">
        {wordmark}
      </Link>
      <SwapButton href="/#v2-contact" className="px-5 py-3">
        Contact
      </SwapButton>
    </header>
  );
};

export default ProjectPageChrome;
