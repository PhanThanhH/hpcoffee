import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, MoveRight, SkipForward } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { CATEGORIES, CONTACT, PRODUCTS, ROASTING_STEPS } from "@/lib/site-data";
import coffee from "@/assets/coffee-home.webp.asset.json";
import logo from "@/assets/hpcoffee-logo.webp.asset.json";
import roasting from "@/assets/roasting.jpg";

const CHAPTERS = ["Khởi nguồn", "Đất mẹ", "Hạt cà phê", "Nghệ thuật rang", "Hương vị", "Vùng đất hứa"];

function JourneyLinks({ final = false }: { final?: boolean }) {
  return <div className="journey-actions">
    <Button asChild className="h-11 bg-gold px-5 text-espresso hover:bg-gold/90"><Link to="/san-pham">KHÁM PHÁ SẢN PHẨM <ArrowRight /></Link></Button>
    <Button asChild variant="outline" className="h-11 border-espresso-foreground/50 bg-transparent px-5 text-espresso-foreground hover:bg-espresso-foreground hover:text-espresso"><Link to="/lien-he">{final ? "LIÊN HỆ H&P COFFEE" : "LIÊN HỆ NGAY"}</Link></Button>
  </div>;
}

export function CinematicJourney({ land, paradise }: { land: string; paradise: string }) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const container = root.current;
      const rail = track.current;
      const view = viewport.current;
      if (!container || !rail || !view) return;
      const distance = () => Math.max(0, rail.scrollWidth - view.clientWidth);
      const tween = gsap.to(rail, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: container, start: "top 80px", end: () => `+=${distance()}`,
          pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (self) => { setProgress(self.progress); setActive(Math.round(self.progress * 5)); },
        },
      });
      trigger.current = tween.scrollTrigger ?? null;
      const panels = gsap.utils.toArray<HTMLElement>(".journey-scene", rail);
      panels.forEach((panel) => {
        const photo = panel.querySelector(".scene-photo");
        if (photo) gsap.fromTo(photo, { xPercent: -5, scale: 1.08 }, {
          xPercent: 5, scale: panel.dataset['chapter'] === "5" ? 1.2 : 1.08,
          ease: "none", scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
        gsap.fromTo(panel.querySelectorAll(".scene-reveal"), { y: 25, opacity: 0.35 }, {
          y: 0, opacity: 1, stagger: 0.08,
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 85%", end: "left 20%", scrub: true },
        });
      });
      const horizontalWheel = (event: WheelEvent) => {
        const current = trigger.current;
        if (!current?.isActive || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        event.preventDefault();
        window.scrollBy({ top: event.deltaX, behavior: "instant" });
      };
      view.addEventListener("wheel", horizontalWheel, { passive: false });
      return () => { trigger.current = null; view.removeEventListener("wheel", horizontalWheel); };
    });
    return () => media.revert();
  }, []);

  const goTo = (index: number) => {
    const destination = Math.max(0, Math.min(5, index));
    const current = trigger.current;
    if (current) window.scrollTo({ top: current.start + (current.end - current.start) * destination / 5, behavior: "smooth" });
    else if (viewport.current) {
      viewport.current.scrollTo({ left: viewport.current.clientWidth * destination, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      if (root.current) window.scrollTo({ top: root.current.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 768 ? 64 : 80), behavior: "instant" });
    }
  };
  const skip = () => {
    const content = document.getElementById("noi-dung");
    if (!content) return;
    window.scrollTo({ top: content.getBoundingClientRect().top + window.scrollY - 80, behavior: "instant" });
    content.focus({ preventScroll: true });
  };

  return <section ref={root} className="cinematic-journey" aria-label="Hành trình H&P COFFEE">
    <div className="journey-topline"><span>H&P COFFEE · HÀNH TRÌNH NGUYÊN BẢN</span><Button variant="ghost" size="sm" onClick={skip} className="text-espresso-foreground hover:bg-espresso-foreground/10 hover:text-espresso-foreground"><SkipForward /> Bỏ qua hiệu ứng</Button></div>
    <div ref={viewport} className="journey-viewport" onScroll={() => {
      if (trigger.current || !viewport.current) return;
      const value = viewport.current.scrollLeft / Math.max(1, viewport.current.scrollWidth - viewport.current.clientWidth);
      setProgress(value); setActive(Math.round(value * 5));
    }}>
      <div ref={track} className="journey-track">
        <article className="journey-scene scene-beginning" data-chapter="0" aria-label="01 – Khởi nguồn">
          <img className="scene-photo" src={coffee.url} alt="Tách cà phê nóng và hạt cà phê rang" fetchPriority="high" />
          <div className="scene-shade" />
          <div className="scene-copy">
            <img src={logo.url} alt="H&P COFFEE" className="scene-brand scene-reveal" width={100} height={100} />
            <p className="scene-eyebrow scene-reveal">01 / THE BEGINNING</p>
            <h1 className="scene-reveal">HƯƠNG VỊ<br />CÀ PHÊ VIỆT NAM</h1>
            <p className="scene-description scene-reveal">Tinh tuyển từng hạt cà phê, lưu giữ hương vị nguyên bản.</p>
            <div className="scene-reveal"><JourneyLinks /></div>
          </div>
          <div className="coffee-steam" aria-hidden="true"><i /><i /><i /></div>
          <div className="journey-beans" aria-hidden="true"><i /><i /><i /><i /></div>
        </article>
        <article className="journey-scene" data-chapter="1" aria-label="02 – Đất mẹ">
          <img className="scene-photo" src={land} alt="Không gian nghệ thuật đồi cà phê xanh trong nắng sớm" loading="lazy" />
          <div className="scene-shade" /><div className="scene-copy">
            <p className="scene-eyebrow scene-reveal">02 / THE LAND</p>
            <h2 className="scene-reveal">Từ đất mẹ.<br />Đến từng hạt.</h2>
            <p className="scene-description scene-reveal">Mỗi hạt cà phê mang trong mình câu chuyện của đất, nắng và người trồng.</p>
            <p className="scene-description scene-reveal">Nguồn cảm hứng cho những hương vị mộc mạc, đậm đà của cà phê Việt Nam.</p>
            <span className="scene-caption">Không gian kể chuyện thương hiệu mang tính nghệ thuật.</span>
          </div>
        </article>
        <article className="journey-scene scene-beans" data-chapter="2" aria-label="03 – Hạt cà phê">
          <div className="scene-wide-copy"><p className="scene-eyebrow scene-reveal">03 / THE BEANS</p><h2 className="scene-reveal">Bốn cá tính. Một tình yêu.</h2>
            <div className="journey-categories">{CATEGORIES.map((category) => <Link to="/san-pham" key={category.name} className="journey-category scene-reveal">
              <img src={category.img} alt={`Hạt cà phê ${category.name}`} loading="lazy" /><h3>{category.name}</h3><p>{category.desc}</p><span>Xem sản phẩm <MoveRight size={16} /></span>
            </Link>)}</div>
          </div>
        </article>
        <article className="journey-scene" data-chapter="3" aria-label="04 – Nghệ thuật rang">
          <img className="scene-photo" src={roasting} alt="Hạt cà phê vừa rang ra lò" loading="lazy" /><div className="scene-shade craft-shade" />
          <div className="scene-wide-copy"><p className="scene-eyebrow scene-reveal">04 / THE CRAFT</p><h2 className="scene-reveal">Nghệ thuật tạo nên hương vị.</h2>
            <ol className="journey-craft">{ROASTING_STEPS.map((step) => <li key={step.n} className="scene-reveal"><span>{step.n}</span><h3>{step.t}</h3><p>{step.d}</p></li>)}</ol>
          </div>
        </article>
        <article className="journey-scene scene-taste" data-chapter="4" aria-label="05 – Hương vị">
          <div className="scene-wide-copy"><p className="scene-eyebrow scene-reveal">05 / THE TASTE</p><h2 className="scene-reveal">Đánh thức vị giác.</h2>
            <div className="journey-products">{PRODUCTS.map((product) => <article key={product.name} className="journey-product scene-reveal">
              <img src={product.img} alt={product.name} loading="lazy" /><div><span className="product-weight">Túi {product.weight}</span><h3>{product.name}</h3><p>{product.desc}</p><div className="journey-product-order"><strong>{product.price}<small>/kg</small></strong><Button asChild size="sm" className="bg-gold text-espresso hover:bg-gold/90"><a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">Đặt qua Zalo <ArrowRight /></a></Button></div></div>
            </article>)}</div>
            <p className="journey-price-note">* Giá tính theo 1kg, đóng túi 500g. Hình ảnh mang tính minh họa. Liên hệ hotline {CONTACT.phone} để đặt hàng.</p>
          </div>
        </article>
        <article className="journey-scene scene-paradise" data-chapter="5" aria-label="06 – Vùng đất hứa">
          <img className="scene-photo" src={paradise} alt="Vùng đất hứa – không gian nghệ thuật đồi cà phê trong bình minh" loading="lazy" /><div className="scene-shade" /><div className="land-mist" aria-hidden="true" />
          <div className="scene-copy"><p className="scene-eyebrow scene-reveal">06 / THE PROMISED LAND</p><p className="promised-brand scene-reveal">H&P COFFEE</p><h2 className="scene-reveal">VÙNG ĐẤT HỨA</h2><p className="promised-subtitle scene-reveal">CỦA NHỮNG HƯƠNG VỊ NGUYÊN BẢN.</p><p className="scene-description scene-reveal">Hương vị cà phê Việt Nam – Mộc mạc và chân thật.</p><div className="scene-reveal"><JourneyLinks final /></div><span className="scene-caption">Không gian kể chuyện thương hiệu mang tính nghệ thuật.</span></div>
        </article>
      </div>
    </div>
    <div className="journey-navigation">
      <div className="journey-nav-heading"><span className="journey-current">0{active + 1}<span> / 06</span></span><span className="journey-hint"><ArrowDown size={14} /><span className="desktop-hint">Cuộn để khám phá</span><span className="mobile-hint">Vuốt để khám phá</span><ArrowRight size={14} /></span>
        <div className="journey-arrows"><Button size="icon" variant="ghost" aria-label="Cảnh trước" onClick={() => goTo(active - 1)} disabled={active === 0}><ArrowLeft /></Button><Button size="icon" variant="ghost" aria-label="Cảnh tiếp theo" onClick={() => goTo(active + 1)} disabled={active === 5}><ArrowRight /></Button></div>
      </div>
      <nav className="journey-chapters" aria-label="Chọn phân cảnh">{CHAPTERS.map((chapter, index) => <Button key={chapter} variant="ghost" className={active === index ? "chapter-active" : ""} aria-label={`Cảnh ${index + 1}: ${chapter}`} aria-current={active === index ? "step" : undefined} onClick={() => goTo(index)}><span>0{index + 1}</span><span>{chapter}</span></Button>)}</nav>
      <div className="journey-progress" role="progressbar" aria-label="Tiến trình hành trình" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><div style={{ transform: `scaleX(${progress})` }} /></div>
    </div>
  </section>;
}