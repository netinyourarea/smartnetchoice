import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Independent Internet & Cable Service Assistance. SmartNet Choice is an independent third-party service assistance provider offering general guidance.",
    ),
  component: Index,
});

function Index() {
  return <SiteFrame><HomePage /></SiteFrame>;
}
