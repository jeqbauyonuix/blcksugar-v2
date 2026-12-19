"use client";

import { useEffect, useState } from "react";
import { CartButton } from "@/components/ui/Cart";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { navigation, site } from "@/config/site";
import Button from "@/components/ui/Button";
import Logo from "./Logo";
import MobileNavigation from "./MobileNavigation";

export default function Header({ menuPage = false }: { menuPage?: boolean }) {
  const [active, setActive] = useState(menuPage ? "/menu" : "/#home");

  useEffect(() => {
    if (menuPage) return;

    const sections = document.querySelectorAll("main > section[id]");
    function updateActive() {
      let href = "/#home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > window.innerHeight * 0.4)
          break;
        href = section.id === "menu" ? "/menu" : "/#" + section.id;
      }
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      setActive(atBottom ? "/#visit" : href);
    }

    updateActive();
    window.addEventListener("scroll", updateActive);
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [menuPage]);

  const links = navigation.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={
        href === active ? (menuPage ? "page" : "location") : undefined
      }
    >
      <span>{label}</span>
    </Link>
  ));
  const actions = (
    <div className="header-actions flex items-center">
      {menuPage ? (
        <Button href="/#visit">Visit us</Button>
      ) : (
        <Button href={site.facebook} icon={MessageCircle}>
          Message us on Facebook
        </Button>
      )}
      <CartButton />
    </div>
  );
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-paper">
      <Logo />
      <nav aria-label="Main" className="desktop-nav flex items-center">
        {links}
      </nav>
      {actions}
      <MobileNavigation>
        {links}
        {actions}
      </MobileNavigation>
    </header>
  );
}
