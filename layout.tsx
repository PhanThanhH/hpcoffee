import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MapPin, Mail, MessageCircle } from "lucide-react";
import { CONTACT, NAV } from "@/lib/site-data";
import logo from "@/assets/hpcoffee-logo.webp.asset.json";
import { Button } from "@/components/ui/button";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="H&P COFFEE – Trang chủ">
      <img src={logo.url} alt="Logo H&P COFFEE" width={64} height={64} className="size-12 shrink-0 object-contain md:size-16" />
      <span className="font-display text-lg font-semibold sm:text-xl">H&P COFFEE</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5 md:h-20">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Menu chính">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary [&.active]:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
        <a href={`tel:${CONTACT.phone}`} className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground lg:inline-flex">
          <Phone className="size-4" /> {CONTACT.phoneDisplay}
        </a>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Đóng menu" : "Mở menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 lg:hidden" aria-label="Menu di động">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="block py-3 text-base font-medium [&.active]:text-primary">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="Logo H&P COFFEE" width={96} height={96} loading="lazy" className="mb-4 size-24 object-contain" />
          <p className="font-display text-2xl font-semibold">H&P COFFEE</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed opacity-75">Hương vị cà phê Việt Nam – rang xay nguyên chất, mộc mạc và chân thật.</p>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Liên kết</p>
          <ul className="space-y-2 text-sm opacity-80">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-gold">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="space-y-3 text-sm opacity-90">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Liên hệ</p>
          <p className="flex gap-3"><Phone className="size-4 shrink-0 text-gold" /><a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a></p>
          <p className="flex gap-3"><Mail className="size-4 shrink-0 text-gold" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <p className="flex gap-3"><MapPin className="size-4 shrink-0 text-gold" />{CONTACT.address}</p>
        </div>
      </div>
      <p className="border-t border-espresso-foreground/10 py-5 text-center text-xs opacity-60">© {new Date().getFullYear()} H&P COFFEE. Mọi quyền được bảo lưu.</p>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3">
      <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo với H&P COFFEE"
        className="grid size-14 place-items-center rounded-full bg-gold text-espresso shadow-lg transition-transform hover:scale-105">
        <span className="flex flex-col items-center text-[11px] font-bold leading-none"><MessageCircle className="mb-0.5 size-5" />Zalo</span>
      </a>
      <a href={`tel:${CONTACT.phone}`} aria-label={`Gọi ${CONTACT.phone}`}
        className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg">
        <Phone className="size-6" />
      </a>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight sm:text-4xl md:text-5xl">{title}</h2>
      {desc && <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">{desc}</p>}
    </div>
  );
}
