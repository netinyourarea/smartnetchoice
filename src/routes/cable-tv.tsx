import { createFileRoute } from "@tanstack/react-router";

import { CableTvPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/cable-tv")({
  head: () => pageHead("Cable TV services", "General informational support related to cable TV services from SmartNet Choice, an independent third-party service assistance provider."),
  component: CableTvRoute,
});

function CableTvRoute() {
  return <SiteFrame><CableTvPage /></SiteFrame>;
}