import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/sections";

export const Route = createFileRoute("/lien-he")({
  head: () => ({
    meta: [
      { title: "Liên hệ – H&P COFFEE" },
      { name: "description", content: "Liên hệ H&P COFFEE – hotline 0357702394." },
      { property: "og:title", content: "Liên hệ – H&P COFFEE" },
      { property: "og:description", content: "Liên hệ H&P COFFEE – hotline 0357702394." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Contact />,
});
