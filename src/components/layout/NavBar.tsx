import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "/peptides/", label: "CATALOGUE" },
  { href: "/trending/", label: "TRENDING" },
  { href: "/learn/", label: "LEARN" },
  { href: "/about/", label: "ABOUT" },
];

export default function NavBar() {
  return (
    <header className="border-b-brutal border-ink bg-paper-white">
      <div className="window-chrome">
        <div className="window-dot bg-accent-red" />
        <div className="window-dot bg-yellow-400" />
        <div className="window-dot bg-positive" />
        <span className="ml-2 font-mono text-xs text-ink-faint">
          peptidecodex.com
        </span>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="group">
          <span className="-rotate-2 inline-block border-brutal border-ink bg-accent-red px-3 py-1 font-mono text-lg font-black text-white transition-transform group-hover:rotate-0">
            PEPTIDE CODEX_
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-brutal border-transparent px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-ink hover:border-ink hover:bg-accent-lime hover:text-[#1a1a1a]"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
