import { createFileRoute } from "@tanstack/react-router";

import { CableTvPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/cable-tv")({
  head: () => pageHead("Cable TV assistance", "Cable TV not working or signal problems? Speak with SmartNet Choice, an independent technical assistance provider, about troubleshooting options."),
  component: CableTvRoute,
});

function CableTvRoute() {
  return <SiteFrame><CableTvPage /></SiteFrame>;
}