import { createFileRoute } from "@tanstack/react-router";
import { Categories, Featured } from "@/components/site/sections";

export const Route = createFileRoute("/san-pham")({
  head: () => ({
    meta: [
      { title: "Sản phẩm – H&P COFFEE" },
      { name: "description", content: "Cà phê Robusta, Arabica, Culi, Blend và rang xay nguyên chất." },
      { property: "og:title", content: "Sản phẩm – H&P COFFEE" },
      { property: "og:description", content: "Cà phê Robusta, Arabica, Culi, Blend và rang xay nguyên chất." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (<><Categories /><Featured /></>),
});
