import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cacheLife } from "next/cache";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/my-bookings" },
  { label: "My Profile", href: "/profile" },
];

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

const columnTitle = "text-sm font-medium uppercase tracking-wide text-white/60";
const linkClass =
  "inline-flex min-h-11 items-center text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

/* সোশ্যাল আইকন (lucide-এ ব্র্যান্ড আইকন নেই, তাই SVG) */
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const socials = [
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedInIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
];

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const copyrightYear = await getCopyrightYear();

  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 md:px-8 md:pt-20">
        {/* লোগো ও ট্যাগলাইন */}
        <div>
          <Link
            href="/"
            className="text-5xl font-semibold tracking-tight md:text-7xl"
          >
            Wanderlust
          </Link>
          <p className="mt-2 text-sm text-white/70">
            Your gateway to extraordinary travel experiences around the world.
          </p>
        </div>

        {/* কলাম */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* নিউজলেটার */}
          <div>
            <h3 className={columnTitle}>Newsletter</h3>
            <p className="mt-2 text-sm text-white/60">
              Subscribe for exclusive travel deals and inspiration
            </p>
            {/* পরে /api/newsletter এ সংযোগ করবে */}
            <form
              action="/api/newsletter"
              method="POST"
              className="mt-4 flex max-w-xs items-center border border-white/20 bg-white/5 focus-within:border-cyan-500"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                name="email"
                required
                placeholder="Enter email"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex size-11 shrink-0 items-center justify-center text-white/80 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>

          {/* কুইক লিংক */}
          <div>
            <h3 className={columnTitle}>Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* সাপোর্ট */}
          <div>
            <h3 className={columnTitle}>Support</h3>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* যোগাযোগ */}
          <div>
            <h3 className={columnTitle}>Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="tel:+17869011532" className={linkClass}>
                  786 901 1532
                </a>
              </li>
              <li>
                <a href="mailto:info@wanderlust.com" className={linkClass}>
                  info@wanderlust.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* নিচের অংশ */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/50">
            &copy; {copyrightYear} Wanderlust. All rights reserved.
          </p>
          <ul className="flex items-center gap-5">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center text-white/80 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
