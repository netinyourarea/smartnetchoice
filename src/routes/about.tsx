import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About us", "Learn about SmartNet Choice, an independent third-party service assistance provider offering general guidance on internet, broadband, Wi-Fi and cable TV."),
  component: AboutRoute,
});

function AboutRoute() {
  return <SiteFrame><AboutPage /></SiteFrame>;
}