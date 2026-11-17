import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Abhilash Pramod | Senior Site Reliability Engineer" },
      {
        name: "description",
        content:
          "Abhilash Pramod is a Senior Site Reliability Engineer with 11+ years across AWS, Kubernetes, cloud platforms, and production reliability.",
      },
      { property: "og:title", content: "Abhilash Pramod | Senior Site Reliability Engineer" },
      {
        property: "og:description",
        content:
          "Senior Site Reliability Engineer with 11+ years across cloud infrastructure, Kubernetes platforms, production reliability, and release orchestration.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <main className="fixed inset-0 bg-background">
      <iframe
        className="block size-full border-0"
        src="/portfolio.html"
        title="Abhilash Pramod — Senior Site Reliability Engineer portfolio"
      />
    </main>
  );
}
