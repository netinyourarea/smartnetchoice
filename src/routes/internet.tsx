import { createFileRoute } from "@tanstack/react-router";

import { InternetPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/internet")({
  head: () => pageHead("Internet & Wi-Fi assistance", "Slow internet or Wi-Fi dropping? Speak with SmartNet Choice, an independent technical assistance provider, about troubleshooting options."),
  component: InternetRoute,
});

function InternetRoute() {
  return <SiteFrame><InternetPage /></SiteFrame>;
}