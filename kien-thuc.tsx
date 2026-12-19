import { createFileRoute } from "@tanstack/react-router";
import { Story, Brewing } from "@/components/site/sections";

export const Route = createFileRoute("/kien-thuc")({
  head: () => ({
    meta: [
      { title: "Kiến thức cà phê – H&P COFFEE" },
      { name: "description", content: "Câu chuyện hạt cà phê và quy trình rang xay." },
      { property: "og:title", content: "Kiến thức cà phê – H&P COFFEE" },
      { property: "og:description", content: "Câu chuyện hạt cà phê và quy trình rang xay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (<><Story /><Brewing /></>),
});
