import { createFileRoute } from "@tanstack/react-router";

import { TermsPage } from "@/components/site/site-legal-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms and conditions", "Review the SmartNet Choice website terms."),
  component: TermsRoute,
});

function TermsRoute() {
  return <SiteFrame><TermsPage /></SiteFrame>;
}