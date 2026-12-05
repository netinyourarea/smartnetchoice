import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, FULL_DISCLAIMER } from "@/components/site/site-data";

export function SectionEyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

export function ArrowLink({ to, children }: { to: "/about" | "/internet" | "/cable-tv" | "/contact"; children: string }) {
  return (
    <Link className="text-link" to={to}>
      <span>{children}</span><ArrowRight aria-hidden="true" />
    </Link>
  );
}

type CallButtonProps = {
  label?: string;
  size?: "default" | "sm" | "lg";
  className?: string;
  variant?: "default" | "outline";
};

/** Every customer action on the site is a direct phone call. */
export function CallButton({ label = "Call", size = "lg", className, variant = "default" }: CallButtonProps) {
  return (
    <Button asChild className={className} size={size} variant={variant}>
      <a href={COMPANY.phoneHref}>
        <Phone aria-hidden="true" /> <span>{label}: <strong className="call-number">{COMPANY.phone}</strong></span>
      </a>
    </Button>
  );
}

export function LiveBadge({ children = "Specialists Available" }: { children?: string }) {
  return (
    <span className="live-badge">
      <span className="live-dot" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Disclaimer({ text = FULL_DISCLAIMER, className = "" }: { text?: string; className?: string }) {
  return <p className={`disclaimer-note ${className}`.trim()}>{text}</p>;
}
