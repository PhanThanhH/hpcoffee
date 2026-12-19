import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/sections";

export const Route = createFileRoute("/gioi-thieu")({
  head: () => ({
    meta: [
      { title: "Giới thiệu – H&P COFFEE" },
      { name: "description", content: "Giới thiệu thương hiệu cà phê H&P COFFEE." },
      { property: "og:title", content: "Giới thiệu – H&P COFFEE" },
      { property: "og:description", content: "Giới thiệu thương hiệu cà phê H&P COFFEE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <About />,
});
