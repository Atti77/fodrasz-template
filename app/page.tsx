// app/page.tsx  (Next.js 14 App Router)
// Tailwind CSS szükséges, + Google Fonts: "Cormorant Garamond" display fonthoz
// globals.css-be: @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&display=swap');

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Szolgáltatások", href: "#szolgaltatasok" },
  { label: "Rólunk", href: "#rolunk" },
  { label: "Galéria", href: "#galeria" },
  { label: "Kapcsolat", href: "#kapcsolat" },
];

const SERVICES = [
  {
    icon: "✦",
    name: "Precíziós női hajvágás",
    duration: "75 perc",
    price: "13 900 Ft",
    description:
      "Arcforma-alapú tervezés, modern textúrázás és tartós forma egyetlen session alatt.",
    tag: "Legnépszerűbb",
  },
  {
    icon: "◈",
    name: "Modern férfi grooming",
    duration: "45 perc",
    price: "8 900 Ft",
    description:
      "Letisztult fade, szakáll korrekció és fejbőrfrissítés – a vonalak hetekig szépek maradnak.",
    tag: null,
  },
  {
    icon: "◇",
    name: "Balayage Signature",
    duration: "180 perc",
    price: "39 000 Ft-tól",
    description:
      "Természetes melírozás mélység- és fényjátékkal, kötelező szerkezetépítő védelemmel.",
    tag: "Prémium",
  },
  {
    icon: "○",
    name: "Regeneráló hajrituálé",
    duration: "60 perc",
    price: "16 000 Ft",
    description:
      "Mélyhidratáció, fedett gőzölés és hosszan tartó fény a száraz vagy károsodott hajra.",
    tag: null,
  },
];

const GALLERY = [
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/3ac989dd214111b6d60a268d2a8670f3d2021e98.jpg",
    alt: "Balayage hajszín eredmény – természetes szőke gradiens",
    label: "Balayage Signature",
    tag: "Prémium",
    cls: "col-span-2 row-span-2 md:col-[1/6] md:row-[1/3] h-[280px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/ec667b81302a327ffb5f8edca6e547ad9b34fbf5.jpg",
    alt: "Profi fodrász ollóval hajat vágva közelkép",
    label: "Precíziós hajvágás",
    tag: null,
    cls: "col-span-1 md:col-[6/9] md:row-[1/2] h-[200px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/c89abf76591569a271c1eb291552565b0185726c.jpg",
    alt: "Modern szalon belseje ívelt tükrökkel",
    label: "Atelier belső tér",
    tag: null,
    cls: "col-span-1 md:col-[9/13] md:row-[1/2] h-[200px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/3967374a4e9e4f7beeb4c005c2459b468045bf69.jpg",
    alt: "Stylist szárítja a vendég hosszú szőke haját",
    label: "Blow-dry styling",
    tag: null,
    cls: "col-span-1 md:col-[6/9] md:row-[2/3] h-[200px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/ff78008d7b3f336a4ed13fa05ddce7408c5b82e0.jpg",
    alt: "Férfi drop fade hajvágás oldalnézetből",
    label: "Férfi grooming",
    tag: null,
    cls: "col-span-1 md:col-[9/13] md:row-[2/3] h-[200px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/07164a6ca7f968b67aa2f97bbbd12b83717d5ae6.jpg",
    alt: "Természetes hullámos szőke haj közelkép",
    label: "Természetes textúra",
    tag: null,
    cls: "col-span-1 md:col-[1/5] md:row-[3/4] h-[200px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/57a3793599459e0771b2aaa21ba5fc85099cf4c6.jpg",
    alt: "Borbély taper haircut-ot végez szakállas vendégen",
    label: "Taper haircut",
    tag: null,
    cls: "col-span-1 md:col-[5/9] md:row-[3/4] h-[200px] md:h-full",
  },
  {
    src: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/bc7c567023bd02e3f9d6edb8c2e3f68e3b517a05.jpg",
    alt: "Göndör natúr haj szőke highlightokkal közelkép",
    label: "Highlight & Curl",
    tag: null,
    cls: "col-span-1 md:col-[9/13] md:row-[3/4] h-[200px] md:h-full",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Végre egy hely, ahol nem csak levágnak, hanem gondolkodnak is a hajon.",
    author: "Kovács Anna",
    role: "Építész",
    initial: "KA",
  },
  {
    quote:
      "Precíz, nyugodt, nagyon professzionális. A forma 5 hét után is tart.",
    author: "Tóth Gábor",
    role: "Márka tanácsadó",
    initial: "TG",
  },
  {
    quote: "A balayage természetes lett, nem túl sok, nem túl kevés. Pont jó.",
    author: "Nagy Zsófia",
    role: "Modell",
    initial: "NZs",
  },
];

const STATS = [
  { value: "4.9", unit: "/5", label: "Vendégértékelés" },
  { value: "8+", unit: " év", label: "Tapasztalat" },
  { value: "100%", unit: "", label: "Személyre szabott" },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function RevealSection({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <RevealSection delay={index * 100} as="article">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`group relative h-full overflow-hidden rounded-3xl border p-7 transition-all duration-500 cursor-default
          ${
            hovered
              ? "border-[#C4703D]/40 bg-[#fdf6ef] shadow-2xl shadow-[#C4703D]/10 -translate-y-1"
              : "border-black/8 bg-white shadow-md shadow-black/5"
          }`}
      >
        {service.tag && (
          <span className="absolute right-5 top-5 rounded-full bg-[#C4703D] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
            {service.tag}
          </span>
        )}

        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl text-xl transition-colors duration-300
            ${hovered ? "bg-[#C4703D] text-white" : "bg-neutral-100 text-neutral-400"}`}
        >
          {service.icon}
        </span>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold leading-snug text-neutral-900">
            {service.name}
          </h3>
          <span
            className="font-display shrink-0 text-2xl font-light text-[#C4703D]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {service.price}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          {service.description}
        </p>

        <div className="mt-5 flex items-center gap-2">
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-neutral-500">
            ⏱ {service.duration}
          </span>
        </div>
      </div>
    </RevealSection>
  );
}

function TestimonialCard({
  item,
  delay,
}: {
  item: (typeof TESTIMONIALS)[0];
  delay: number;
}) {
  return (
    <RevealSection delay={delay} as="article">
      <div className="flex h-full flex-col justify-between rounded-3xl border border-black/8 bg-white p-7 shadow-md shadow-black/5">
        <div>
          <div className="mb-4 flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="h-4 w-4 fill-[#C4703D]"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p
            className="text-xl leading-snug text-neutral-800"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            &quot;{item.quote}&quot;
          </p>
        </div>
        <div className="mt-6 flex items-center gap-3 border-t border-black/8 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C4703D]/15 text-xs font-bold text-[#C4703D]">
            {item.initial}
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              {item.author}
            </p>
            <p className="text-xs text-neutral-500">{item.role}</p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-[#FAF8F5] text-neutral-900 scroll-smooth antialiased"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── HEADER ── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-black/8 bg-white/90 backdrop-blur-2xl shadow-sm shadow-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
              Budapest
            </span>
            <span className="text-2xl font-light tracking-tight text-neutral-950">
              Atelier <span className="text-[#C4703D]">Fodrász</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-600 md:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative py-1 transition-colors hover:text-neutral-950 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C4703D] after:transition-all hover:after:w-full"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <a
              href="https://booking.netvibe.hu"
              className="hidden rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white transition duration-200 hover:bg-[#C4703D] md:inline-block"
            >
              Időpontfoglalás
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white md:hidden"
              aria-label="Menü"
            >
              <span
                className={`h-0.5 w-5 bg-neutral-800 transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 w-5 bg-neutral-800 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 w-5 bg-neutral-800 transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden border-b border-black/8 bg-white/95 backdrop-blur-2xl transition-all duration-300 md:hidden ${
            menuOpen ? "max-h-80 py-4" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-5">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 hover:text-neutral-950"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://booking.netvibe.hu"
              className="mt-2 rounded-full bg-neutral-950 px-6 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setMenuOpen(false)}
            >
              Időpontfoglalás
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="relative min-h-[92vh] overflow-hidden px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-[#E8B289]/30 blur-[100px]" />
          <div className="pointer-events-none absolute -right-32 bottom-10 h-[400px] w-[400px] rounded-full bg-[#C4703D]/20 blur-[80px]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0e6d8]/50 blur-[60px]" />

          <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            {/* Left copy */}
            <div>
              <RevealSection>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C4703D]/25 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C4703D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4703D] animate-pulse" />
                  Prémium Hair Studio · Budapest
                </span>
              </RevealSection>

              <RevealSection delay={100}>
                <h1
                  className="mt-6 text-[clamp(3rem,7vw,5.5rem)] font-light leading-[1.04] tracking-tight text-neutral-950"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Tudatos forma.
                  <br />
                  <em className="not-italic text-[#C4703D]">Értelmes</em>{" "}
                  elegancia.
                </h1>
              </RevealSection>

              <RevealSection delay={200}>
                <p className="mt-7 max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg">
                  Letisztult szalonélmény, ahol a hajvágás, színezés és ápolás
                  egyetlen professzionális rendszerben találkozik.
                </p>
              </RevealSection>

              <RevealSection delay={300}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="https://booking.netvibe.hu"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#C4703D] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#C4703D]/30 transition duration-200 hover:bg-[#b55e2c] hover:shadow-[#C4703D]/40 hover:-translate-y-0.5"
                  >
                    Kérek időpontot
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                  <a
                    href="#szolgaltatasok"
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-8 py-3.5 text-sm font-semibold text-neutral-900 transition hover:border-black/30 hover:bg-neutral-50"
                  >
                    Szolgáltatási menü
                  </a>
                </div>
              </RevealSection>

              {/* Stats row */}
              <RevealSection delay={400}>
                <div className="mt-12 flex flex-wrap gap-6">
                  {STATS.map((s) => (
                    <div key={s.label} className="flex flex-col">
                      <span
                        className="text-3xl font-light leading-none text-neutral-950"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {s.value}
                        <span className="text-[#C4703D]">{s.unit}</span>
                      </span>
                      <span className="mt-1 text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>

            {/* Right visual */}
            <RevealSection delay={150} className="relative">
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/15">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop"
                  alt="Modern prémium fodrászszalon belső tér"
                  className="h-[520px] w-full object-cover"
                />
                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/30 bg-white/80 px-4 py-3 backdrop-blur-md">
                  <div className="flex -space-x-2">
                    {["KA", "TG", "NZs"].map((i) => (
                      <div
                        key={i}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#C4703D]/20 text-[10px] font-bold text-[#C4703D]"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-neutral-900">
                      500+ elégedett vendég
                    </p>
                    <p className="text-[10px] text-neutral-500">
                      ★★★★★ átlagos értékelés
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -right-4 top-10 hidden rounded-2xl border border-black/8 bg-white p-4 shadow-xl shadow-black/10 lg:block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400">
                  Következő szabad időpont
                </p>
                <p className="mt-1 text-base font-semibold text-neutral-900">
                  Ma, 16:30
                </p>
                <a
                  href="#kapcsolat"
                  className="mt-2 block rounded-full bg-neutral-950 px-4 py-1.5 text-center text-xs font-semibold text-white"
                >
                  Foglalom
                </a>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="szolgaltatasok" className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <RevealSection>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4703D]">
                  Szolgáltatások
                </p>
                <h2
                  className="mt-3 text-4xl font-light leading-tight sm:text-5xl"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Tisztán érthető árak,
                  <br />
                  prémium minőség.
                </h2>
              </RevealSection>
              <RevealSection delay={100}>
                <p className="max-w-sm text-sm leading-relaxed text-neutral-500 sm:text-right">
                  Minden csomag tartalmazza a konzultációt, professzionális
                  termékhasználatot és a végső stylingot.
                </p>
              </RevealSection>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {SERVICES.map((service, i) => (
                <ServiceCard key={service.name} service={service} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section
          id="rolunk"
          className="relative overflow-hidden bg-neutral-950 px-5 py-24 text-white sm:px-8"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-[#C4703D]/10 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
            <RevealSection className="relative overflow-hidden rounded-[2.5rem]">
              <img
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1200&auto=format&fit=crop"
                alt="Stylist munka közben"
                className="h-[480px] w-full object-cover"
              />
              <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-white/10" />
            </RevealSection>

            <RevealSection delay={150}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4703D]">
                Rólunk
              </p>
              <h2
                className="mt-4 text-4xl font-light leading-tight text-white sm:text-5xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Nyugodt tempó,
                <br />
                maximális figyelem.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-neutral-300">
                Az Atelier Fodrász olyan hely, ahol nem futószalagon dolgozunk.
                Minden vendégnek dedikált időt adunk, hogy a végeredmény ne csak
                trendi, hanem hosszú távon is viselhető legyen.
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-400">
                A technikai precizitás mellé erős stílustanácsadást kapsz:
                arányok, textúrák, fények és napi rutinra optimalizált forma.
              </p>

              <blockquote className="mt-10 border-l-2 border-[#C4703D] pl-6">
                <p
                  className="text-2xl font-light italic text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  &quot;A jó frizura nem hangos. Magabiztos.&quot;
                </p>
                <footer className="mt-3 text-[11px] uppercase tracking-[0.15em] text-neutral-400">
                  — Barta Nóra, kreatív vezető
                </footer>
              </blockquote>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "Évek tapasztalat", value: "8+" },
                  { label: "Elégedett vendég", value: "500+" },
                  { label: "Prémium brand partner", value: "12" },
                  { label: "Ismétlő vendég arány", value: "94%" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p
                      className="text-3xl font-light text-[#C4703D]"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-neutral-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── GALLERY ── */}
        <section id="galeria" className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            {/* Header */}
            <RevealSection className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4703D]">
                  Galéria
                </p>
                <h2
                  className="mt-3 text-4xl font-light leading-[1.1] sm:text-5xl"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Valódi munkák,
                  <br />
                  <span className="italic text-neutral-400">
                    valódi karakterek.
                  </span>
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-neutral-500">
                Minden kép valódi vendégünkről készült — nem stock fotók, hanem
                saját munkáink.
              </p>
            </RevealSection>

            {/* Bento Grid */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:grid-rows-[250px_255px_230px]">
              {GALLERY.map((img, i) => (
                <RevealSection
                  key={img.src}
                  delay={i * 70}
                  className={`group relative overflow-hidden rounded-2xl ${img.cls}`}
                  as="div"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06] group-hover:brightness-[0.88]"
                    loading={i === 0 ? "eager" : "lazy"}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Label */}
                  <span className="absolute bottom-4 left-4 translate-y-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {img.label}
                  </span>

                  {/* Optional tag badge */}
                  {img.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#C4703D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                      {img.tag}
                    </span>
                  )}
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
        {/* ── TESTIMONIALS ── */}
        <section className="bg-[#F4EEE7] px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <RevealSection className="mb-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4703D]">
                Vélemények
              </p>
              <h2
                className="mt-3 text-4xl font-light sm:text-5xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Mit mondanak rólunk?
              </h2>
            </RevealSection>
            <div className="grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((item, i) => (
                <TestimonialCard
                  key={item.author}
                  item={item}
                  delay={i * 100}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── BOOKING CTA BAND ── */}
        <section className="relative overflow-hidden bg-[#C4703D] px-5 py-20 text-white sm:px-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 70% 50%, white 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <RevealSection>
              <h2
                className="text-4xl font-light leading-snug sm:text-5xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Készen állsz az első látogatásra?
              </h2>
              <p className="mt-4 text-base text-white/80">
                Foglalj időpontot online, vagy hívj minket közvetlenül. Az első
                konzultáció mindig ingyenes.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="https://booking.netvibe.hu"
                  className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#C4703D] shadow-lg transition hover:bg-neutral-100"
                >
                  Időpontot foglalok
                </a>
                <a
                  href="tel:+36302148899"
                  className="rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  +36 30 214 8899
                </a>
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        id="kapcsolat"
        className="bg-neutral-950 px-5 py-20 text-white sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  Budapest
                </span>
                <h3 className="mt-1 text-3xl font-light">
                  Atelier <span className="text-[#C4703D]">Fodrász</span>
                </h3>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
                Professzionális szalonélmény azoknak, akik szeretik a csendes,
                igényes minőséget.
              </p>
              <div className="mt-6 flex gap-3">
                {["Ig", "Fb", "TT"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-semibold text-neutral-400 transition hover:border-[#C4703D] hover:text-[#C4703D]"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Kapcsolat
              </h4>
              <ul className="mt-5 space-y-3 text-sm text-neutral-400">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-[#C4703D]">📍</span>
                  <span>1053 Budapest, Kecske utca 12.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C4703D]">📞</span>
                  <a
                    href="tel:+36302148899"
                    className="transition hover:text-white"
                  >
                    +36 30 214 8899
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C4703D]">✉</span>
                  <a
                    href="mailto:hello@atelierfodrasz.hu"
                    className="transition hover:text-white"
                  >
                    hello@atelierfodrasz.hu
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Nyitvatartás & Foglalás
              </h4>
              <div className="mt-5 space-y-2 text-sm text-neutral-400">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Hétfő – Péntek</span>
                  <span className="text-white">09:00 – 20:00</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Szombat</span>
                  <span className="text-white">09:00 – 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Vasárnap</span>
                  <span className="text-neutral-500">Zárva</span>
                </div>
              </div>
              <a
                href="https://booking.netvibe.hu"
                className="mt-6 inline-block rounded-full bg-[#C4703D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b55e2c]"
              >
                Időpontot kérek
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center">
            <p className="text-xs text-neutral-600">
              © 2025 Atelier Fodrász. Minden jog fenntartva.
            </p>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-600">
                A weboldalt készítette
              </p>
              <a
                href="https://netvibe.hu"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-400 transition hover:text-[#C4703D]"
              >
                Netvibe
                <span className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
