import { clsx, type ClassValue } from "clsx";

/** Tailwind classname merger. Use for conditional className composition. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
