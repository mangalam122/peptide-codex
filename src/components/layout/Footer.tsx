export default function Footer() {
  return (
    <footer className="mt-16 border-t-brutal border-ink bg-paper-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="disclaimer-box mb-6">
          <p className="font-bold uppercase">
            &#9888; CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
          </p>
          <p className="mt-1">
            This is not medical advice. User experiences are anecdotal and
            unverified. Research summaries are simplified — read original papers
            for full context. Consult a healthcare professional before making any
            health decisions.
          </p>
        </div>
        <div className="flex items-center justify-between text-xs text-ink-faint">
          <span className="font-mono">
            PEPTIDE CODEX &copy; {new Date().getFullYear()}
          </span>
          <span className="font-mono">
            Built with science. No corporate sponsors.
          </span>
        </div>
      </div>
    </footer>
  );
}
