import Link from "next/link";

/** The footer every page shares; Privacy and Terms are real pages since 2026-11-26. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>bckup · The platform for professional photographers.</span>
      <div className="site-footer-links">
        <Link href="/compare">Compare</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href="mailto:support@bckup.net">support@bckup.net</a>
      </div>
    </footer>
  );
}
