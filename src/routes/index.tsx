import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Having internet or Wi-Fi problems? Get assistance with your internet, router & cable connection from SmartNet Choice, an independent third-party service assistance provider.",
    ),
  component: Index,
});

function Index() {
  return <SiteFrame><HomePage /></SiteFrame>;
}
