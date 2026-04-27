"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/peptides/", label: "DATABASE" },
  { href: "/trending/", label: "TRENDING" },
  { href: "/learn/", label: "LEARN" },
  { href: "/about/", label: "ABOUT" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-[52px] items-center justify-between border-b-brutal border-ink bg-paper/90 px-5 backdrop-blur-sm md:h-14 md:px-gutter">
        <Link
          href="/"
          className="font-mono text-[13px] font-bold tracking-[0.12em] text-ink"
          onClick={() => setMobileOpen(false)}
        >
          PEPTIDE<span className="text-accent-red">_</span>CODEX
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                    active
                      ? "text-ink underline decoration-accent-lime decoration-2 underline-offset-[6px]"
                      : "text-ink-soft hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden bg-ink px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-paper md:inline-block">
            LIVE
          </span>
          <ThemeToggle />
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper md:hidden">
          <div className="flex h-[52px] items-center justify-between border-b-brutal border-ink px-5">
            <span className="font-mono text-[13px] font-bold tracking-[0.12em]">
              PEPTIDE<span className="text-accent-red">_</span>CODEX
            </span>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} strokeWidth={2.5} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col px-5 py-6">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-[48px] items-center border-b border-ink/15 font-mono text-[18px] tracking-[0.08em] transition-colors",
                    active ? "text-accent-red" : "text-ink hover:text-accent-red"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
