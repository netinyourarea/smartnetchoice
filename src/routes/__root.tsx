import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site/site-shell";

function NotFoundComponent() {
  return (
    <SiteFrame>
      <section className="not-found-page site-container">
        <p className="eyebrow">SMARTNET CHOICE</p>
        <h1>That page isn’t connected.</h1>
        <p>The address may have changed. Return to the home page to find internet and TV services.</p>
        <Button asChild>
          <Link to="/">
            Back to home <ArrowRight />
          </Link>
        </Button>
      </section>
    </SiteFrame>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { title: "SmartNet Choice | Independent Internet, Wi-Fi & Cable Technical Assistance" },
      {
        name: "description",
        content: "Get assistance with your internet, router & cable connection from SmartNet Choice, an independent technical assistance provider.",
      },
      { name: "author", content: "SmartNet Choice" },
      { property: "og:title", content: "SmartNet Choice | Independent Service Assistance" },
      {
        property: "og:description",
        content: "Get assistance with your internet, router & cable connection from SmartNet Choice, an independent technical assistance provider.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <Outlet />
    </QueryClientProvider>
  );
}
