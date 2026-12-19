import Link from "next/link";
import { navigation, site } from "@/config/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative flex items-center justify-between">
      <Logo />
      <div className="footer-center text-center">
        <nav aria-label="Footer" className="flex justify-center">
          {navigation.map(({ href, label }) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <p>{site.name} · Cabuyao, Laguna</p>
      </div>
      <div className="socials flex items-center">
        <a href={site.facebook} aria-label="BLCK SUGAR on Facebook">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.08V12h3.045V9.36c0-3.008 1.792-4.672 4.533-4.672 1.313 0 2.686.235 2.686.235v2.953H15.83c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.47h-2.796v8.38A12 12 0 0 0 24 12Z" />
          </svg>
        </a>
        <svg
          role="img"
          aria-label="Instagram"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
        >
          <rect x="2" y="2" width="20" height="20" rx="6" />
          <circle cx="12" cy="12" r="4.7" />
          <circle
            cx="18.15"
            cy="5.85"
            r="1.25"
            fill="currentColor"
            stroke="none"
          />
        </svg>
        <svg
          role="img"
          aria-label="TikTok"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M13 1h4c.3 3.2 2.1 5.3 5.5 5.6v4.1a10 10 0 0 1-5.5-1.8v7a7.25 7.25 0 1 1-7.25-7.25c.4 0 .8.03 1.25.1V13c-.36-.14-.8-.22-1.25-.22a3.12 3.12 0 1 0 3.12 3.12Z" />
        </svg>
      </div>
    </footer>
  );
}
