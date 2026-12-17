import Link from "next/link";
import { BookDemoButton } from "@/components/BookDemo";

/**
 * Top nav. The CTA opens the Book a demo modal. "Sign in" goes to bckup
 * Studio for customers we've already set up — shown only when
 * NEXT_PUBLIC_STUDIO_URL is configured.
 */
const STUDIO = process.env.NEXT_PUBLIC_STUDIO_URL?.replace(/\/+$/, "");

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-name">bckup</span>
      </Link>
      <nav aria-label="Main" className="nav-links">
        <Link href="/#events">Events</Link>
        <Link href="/#sharing">Sharing</Link>
        <Link href="/#archive">Archive</Link>
        {STUDIO ? <a href={`${STUDIO}/signin`}>Sign in</a> : null}
        <BookDemoButton source="header" className="btn btn-dark" />
      </nav>
    </header>
  );
}
