"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";

export default function MobileNavigation({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const Icon = open ? X : Menu;

  return (
    <nav
      aria-label="Mobile"
      className="mobile-nav"
      onMouseDown={(event) => {
        // WebKit otherwise blurs the toggle and hides the link before click.
        if (open) event.preventDefault();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-links"
        ref={toggle}
        onClick={(event) => {
          event.currentTarget.focus();
          setOpen(!open);
        }}
      >
        <Icon aria-hidden="true" />
      </button>
      <div id="mobile-links" hidden={!open} onClick={() => setOpen(false)}>
        {children}
      </div>
    </nav>
  );
}
