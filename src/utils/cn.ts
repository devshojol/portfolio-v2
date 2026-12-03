import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins class names with clsx and resolves conflicting Tailwind classes with tailwind-merge. */
export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
