import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

type ButtonProps = {
  href: string;
  children?: string;
  icon?: LucideIcon;
  light?: boolean;
};

export default function Button({
  href,
  children = "Explore menu",
  icon: Icon = ArrowRight,
  light,
}: ButtonProps) {
  return (
    <Link className={`button ${light ? "button-light" : ""}`} href={href}>
      {children}
      <Icon aria-hidden="true" />
    </Link>
  );
}
