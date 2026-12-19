import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { BREW, CATEGORIES, CONTACT, PRODUCTS, ROASTING_STEPS } from "@/lib/site-data";
import { SectionTitle } from "./layout";
import roasting from "@/assets/roasting.jpg";
import arabica from "@/assets/arabica.jpg";
import robusta from "@/assets/robusta.jpg";
import ground from "@/assets/ground.jpg";

const sec = "mx-auto max-w-7xl px-4 py-16 sm:px-5 md:py-28";

export function About() {
  return (
    <section className={`${sec} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
      <div className="relative pb-10 pr-10 sm:pb-14 sm:pr-14">
        <img src={arabica} alt="Hạt cà phê Arabica rang" loading="lazy" width={1472} height={1104} className="aspect-[4/3] w-full rounded-md object-cover shadow-xl" />
        <img src={robusta} alt="Hạt cà phê Robusta rang" loading="lazy" width={1472} height={1104} className="absolute bottom-0 right-0 aspect-square w-2/5 rounded-md border-4 border-background object-cover shadow-xl sm:border-8" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-normal text-gold">Về chúng tôi</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">Câu chuyện của H&P COFFEE</h2>
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground md:text-base">H&P COFFEE ra đời từ tình yêu với hạt cà phê Việt Nam. Chúng tôi mong muốn mang đến những ly cà phê mộc mạc, đậm đà – đúng với hương vị mà người Việt vẫn yêu thích mỗi sáng.</p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">Từ Robusta, Arabica, Culi đến các dòng Blend, mỗi sản phẩm đều được rang xay nguyên chất, phục vụ gia đình, văn phòng và quán cà phê.</p>
        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6 text-center">
          {["Rang xay nguyên chất", "Hạt cà phê Việt", "Tư vấn tận tình"].map((t) => (
            <p key={t} className="font-display text-sm font-semibold leading-snug text-primary md:text-base">{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="bg-cream">
      <div className={sec}>
        <SectionTitle eyebrow="Danh mục" title="Dòng cà phê nổi bật" desc="Mỗi loại hạt mang một cá tính hương vị riêng." />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <article key={c.name} className="group relative overflow-hidden rounded-md shadow-sm">
              <img src={c.img} alt={`Cà phê ${c.name}`} loading="lazy" width={1472} height={1104} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-espresso/95 via-espresso/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-espresso-foreground sm:p-6">
                <h3 className="font-display text-lg font-semibold tracking-normal sm:text-2xl">{c.name}</h3>
                <p className="mt-1 hidden text-sm opacity-80 sm:block">{c.desc}</p>
                <Link to="/san-pham" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-2 text-xs font-semibold text-espresso sm:px-4 sm:text-sm">
                  Xem sản phẩm <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Featured() {
  return (
    <section className={sec}>
      <SectionTitle eyebrow="Nổi bật" title="Sản phẩm được yêu thích" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {PRODUCTS.map((p) => (
          <article key={p.name} className="group flex flex-col overflow-hidden rounded-md bg-card shadow-md ring-1 ring-border transition-shadow hover:shadow-2xl">
            <div className="relative overflow-hidden bg-cream">
              <img src={p.img} alt={p.name} loading="lazy" width={1472} height={1104} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-espresso/85 px-3 py-1 text-xs font-semibold text-espresso-foreground">{p.tag}</span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <p className="text-xs uppercase tracking-normal text-gold">Túi {p.weight}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{p.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-6 flex items-end justify-between gap-3 border-t border-border pt-5">
                <p className="text-2xl font-bold text-primary">{p.price}<span className="ml-1 text-sm font-normal text-muted-foreground">/kg</span></p>
                <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">Đặt qua Zalo</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm italic text-muted-foreground">* Giá tính theo 1kg, đóng túi 500g. Hình ảnh mang tính minh họa. Liên hệ hotline {CONTACT.phone} để đặt hàng.</p>
    </section>
  );
}

export function Story() {
  return (
    <section className="bg-espresso text-espresso-foreground">
      <div className={`${sec} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-gold">Câu chuyện hạt cà phê</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">Từ hạt nhân đến ly cà phê</h2>
          <p className="mt-5 text-[15px] leading-relaxed opacity-80 md:text-base">Mỗi hạt cà phê mang trong mình câu chuyện của đất, nắng và người trồng. Quy trình rang xay cẩn thận giúp đánh thức hương vị vốn có của từng loại hạt.</p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2">
            {ROASTING_STEPS.map((s) => (
              <li key={s.n} className="border-l-2 border-gold pl-4">
                <p className="font-display text-2xl text-gold">{s.n}</p>
                <p className="mt-1 font-semibold">{s.t}</p>
                <p className="mt-1 text-sm opacity-75">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
        <img src={roasting} alt="Hạt cà phê vừa rang ra lò" loading="lazy" width={1472} height={1104} className="aspect-[4/3] w-full rounded-md object-cover" />
      </div>
    </section>
  );
}

export function Brewing() {
  return (
    <section className={sec}>
      <SectionTitle eyebrow="Kiến thức pha chế" title="Pha ly cà phê ngon tại nhà" desc="Vài gợi ý cơ bản để bạn tận hưởng trọn vẹn hương vị hạt cà phê." />
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <img src={ground} alt="Bột cà phê và phin pha truyền thống" loading="lazy" width={1472} height={1104} className="aspect-[4/3] w-full rounded-md object-cover shadow-lg" />
        <div className="space-y-4">
          {BREW.map((b, i) => (
            <div key={b.t} className="flex gap-4 border-b border-border py-5 sm:py-6">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-primary-foreground">{i + 1}</span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold sm:text-xl">{b.t}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const items = [
    { icon: Phone, label: "Hotline", value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
    { icon: MessageCircle, label: "Zalo", value: CONTACT.phone, href: CONTACT.zalo },
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: "Địa chỉ", value: CONTACT.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}` },
  ];
  return (
    <section id="lien-he" className="bg-cream">
      <div className={sec}>
        <SectionTitle eyebrow="Liên hệ" title="Đặt hàng & tư vấn" desc="Liên hệ H&P COFFEE để được tư vấn sản phẩm và đặt hàng." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <a key={i.label} href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              className="flex gap-4 rounded-md bg-card p-5 shadow-sm transition-shadow hover:shadow-lg sm:block sm:p-6">
              <i.icon className="size-6 shrink-0 text-gold" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-normalst text-muted-foreground sm:mt-4">{i.label}</p>
                <p className="mt-1 break-words font-medium">{i.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
