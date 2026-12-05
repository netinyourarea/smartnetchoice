import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { routeTree } from "@/routeTree.gen";
import { COMPANY, NAVIGATION } from "@/components/site/site-data";
import { AboutPage, CableTvPage, ContactPage, HomePage, InternetPage } from "@/components/site/site-pages";

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) => (
    <a href={to} className={className}>{children}</a>
  ),
}));

describe("App routing", () => {
  it.each(["/", "/about", "/internet", "/cable-tv", "/contact", "/privacy-policy", "/terms", "/disclaimer"])(
    "matches the requested content page at %s",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );

  it("keeps the main navigation focused on five core pages", () => {
    expect(NAVIGATION.map((item) => item.to)).toEqual(["/", "/about", "/internet", "/cable-tv", "/contact"]);
  });
});

describe("Call-first content", () => {
  const pages = { HomePage, AboutPage, InternetPage, CableTvPage, ContactPage };

  it("uses the primary phone number", () => {
    expect(COMPANY.phone).toBe("(844) 398-1584");
    expect(COMPANY.phoneHref).toBe("tel:8443981584");
  });

  it.each(Object.entries(pages))("%s has no forms and dials the business", (_name, Page) => {
    const markup = renderToStaticMarkup(<Page />);
    expect(markup).not.toContain("<form");
    expect(markup).toContain('href="tel:8443981584"');
  });
});

describe("Compliance content", () => {
  it("states the independent third-party disclaimer on the home page outside the hero", () => {
    const markup = renderToStaticMarkup(<HomePage />);
    const afterHero = markup.slice(markup.indexOf("</section>"));
    expect(afterHero).toContain("independent third-party service assistance provider");
    expect(markup.slice(0, markup.indexOf("</section>"))).not.toContain("independent third-party service assistance provider. We are not");
  });

  it("contains no pricing, bundle or official-support wording", () => {
    const text = [HomePage, AboutPage, InternetPage, CableTvPage, ContactPage]
      .map((Page) => renderToStaticMarkup(<Page />))
      .join(" ")
      .toLowerCase();
    for (const word of ["bundle", "pricing", "per month", "/mo", "official support", "partner of"]) {
      expect(text).not.toContain(word);
    }
  });
});
