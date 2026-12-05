import { createFileRoute } from "@tanstack/react-router";

import { DisclaimerPage } from "@/components/site/site-legal-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageHead("Disclaimer", "SmartNet Choice is an independent third-party service assistance provider, not affiliated with, authorized by, or endorsed by any service provider."),
  component: DisclaimerRoute,
});

function DisclaimerRoute() {
  return <SiteFrame><DisclaimerPage /></SiteFrame>;
}
