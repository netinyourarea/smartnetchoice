import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Call SmartNet Choice to speak with a support specialist about slow internet, Wi-Fi, router or cable TV problems."),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteFrame><ContactPage /></SiteFrame>;
}