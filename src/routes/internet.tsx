import { createFileRoute } from "@tanstack/react-router";

import { InternetPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/internet")({
  head: () => pageHead("Internet services", "General guidance and information about home internet and Wi-Fi from SmartNet Choice, an independent third-party service assistance provider."),
  component: InternetRoute,
});

function InternetRoute() {
  return <SiteFrame><InternetPage /></SiteFrame>;
}