import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Contact SmartNet Choice, an independent third-party service assistance provider, for general guidance on internet and cable TV services."),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteFrame><ContactPage /></SiteFrame>;
}