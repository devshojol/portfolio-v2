"use client";

import { motion } from "motion/react";
import { cn } from "@/utils/cn";

/** Button wrapper that tilts its children slightly from the top-left corner on hover. */
const HoverEffect = ({
  children,
  className,
  onclick,
}: {
  children: React.ReactNode;
  className?: string;
  onclick?: () => void;
}) => {
  return (
    <motion.button
      onClick={onclick}
      whileHover={{ rotate: 2.5 }}
      transition={{ ease: "easeInOut" }}
      className={cn("origin-top-left", className)}>
      {children}
    </motion.button>
  );
};

export default HoverEffect;
