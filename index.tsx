import { createFileRoute } from "@tanstack/react-router";
import { CinematicJourney } from "@/components/site/cinematic-journey";
import land from "@/assets/coffee-land.webp.asset.json";
import paradise from "@/assets/promised-land.webp.asset.json";
import { About, Categories, Featured, Story, Brewing, Contact } from "@/components/site/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "H&P COFFEE – Hương vị cà phê Việt Nam" },
      { name: "description", content: "Cà phê Robusta, Arabica, Culi, Blend rang xay nguyên chất từ H&P COFFEE, Nha Trang. Hotline 0357702394." },
      { property: "og:title", content: "H&P COFFEE – Hương vị cà phê Việt Nam" },
      { property: "og:description", content: "Cà phê rang xay nguyên chất Robusta, Arabica, Culi và Blend." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <CinematicJourney land={land.url} paradise={paradise.url} />
      <div id="noi-dung" tabIndex={-1} className="journey-content">
        <About />
        <Categories />
        <Featured />
        <Story />
        <Brewing />
        <Contact />
      </div>
    </>
  );
}
