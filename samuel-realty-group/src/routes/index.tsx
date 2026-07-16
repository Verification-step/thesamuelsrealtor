import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast, Toaster } from "sonner";
import { z } from "zod";
import {
  ArrowRight,
  ArrowUp,
  BedDouble,
  Bath,
  Check,
  ChevronDown,
  Facebook,
  Home,
  Instagram,
  Key,
  Linkedin,
  Mail,
  MapPin,
  Maximize,
  Menu,
  Minus,
  Phone,
  Plus,
  Quote,
  Search,
  Sparkles,
  Star,
  Users,
  X,
  Youtube,
} from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import heroHome from "@/assets/hero-home.jpg";
import agentsPortrait from "@/assets/agents-portrait.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import interiorBedroom from "@/assets/interior-bedroom.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
});

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#properties", label: "Properties" },
  { href: "#why-us", label: "Why Us" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const properties = [
  {
    slug: "scarborough-family",
    image: property1,
    status: "For Sale",
    title: "Modern Family Residence",
    location: "Scarborough, ON",
    price: "$1,349,000",
    beds: 4,
    baths: 3,
    sqft: "2,850",
  },
  {
    slug: "downtown-condo",
    image: property2,
    status: "For Sale",
    title: "Downtown Skyline Suite",
    location: "Toronto, ON",
    price: "$898,000",
    beds: 2,
    baths: 2,
    sqft: "1,120",
  },
  {
    slug: "markham-estate",
    image: property3,
    status: "Just Listed",
    title: "Executive Stone Estate",
    location: "Markham, ON",
    price: "$2,195,000",
    beds: 5,
    baths: 5,
    sqft: "4,200",
  },
  {
    slug: "pickering-townhome",
    image: property4,
    status: "For Sale",
    title: "Contemporary Townhome",
    location: "Pickering, ON",
    price: "$789,000",
    beds: 3,
    baths: 3,
    sqft: "1,780",
  },
];

const leadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(254),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  intent: z.string().max(60),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  property_slug: z.string().max(80).optional().or(z.literal("")),
});


function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

  const requestViewing = (slug: string) => {
    setSelectedProperty(slug);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 20);
  };

  return (
    <div className="min-h-screen bg-background text-charcoal">
      <style>{`
        [data-reveal]{opacity:0;transform:translateY(24px);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1)}
        [data-reveal].is-visible{opacity:1;transform:none}
        .hero-kenburns{animation:kenburns 18s ease-out forwards}
        @keyframes kenburns{from{transform:scale(1.08)}to{transform:scale(1)}}
      `}</style>

      <Toaster position="top-center" theme="light" toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />

      <Nav scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        <Hero />
        <About />
        <Services />
        <Properties onRequestViewing={requestViewing} />
        <WhyUs />
        <Testimonials />
        <BuyingProcess />
        <SellingProcess />
        <FAQ />
        <CTABand />
        <Contact
          selectedPropertySlug={selectedProperty}
          onClearProperty={() => setSelectedProperty(null)}
        />
      </main>


      <Footer />

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-charcoal text-white shadow-lg transition-all hover:bg-ink ${
          showTop ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ---------------- Navigation ---------------- */

function Nav({
  scrolled,
  menuOpen,
  setMenuOpen,
}: {
  scrolled: boolean;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-white/95 backdrop-blur border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <div className="container-lux flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <span
            className={`font-display text-2xl font-semibold tracking-tight ${
              scrolled || menuOpen ? "text-charcoal" : "text-white"
            }`}
          >
            DS
          </span>
          <span
            className={`text-[10px] font-medium tracking-[0.28em] uppercase ${
              scrolled || menuOpen ? "text-graphite" : "text-white/80"
            }`}
          >
            Home Expert
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-charcoal hover:text-remax"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-remax px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-remax-dark hover:shadow-md"
          >
            Book Consultation
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden grid h-10 w-10 place-items-center rounded-full ${
            scrolled || menuOpen ? "text-charcoal" : "text-white"
          }`}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-hairline bg-white">
          <div className="container-lux py-6 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-charcoal border-b border-hairline text-base font-medium hover:text-remax"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-remax px-5 py-3 text-sm font-medium text-white"
            >
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroHome}
          alt="Luxury Canadian home at dusk"
          className="hero-kenburns h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative container-lux flex min-h-[100svh] flex-col justify-end pb-20 pt-40 text-white">
        <div className="max-w-3xl">
          <div className="animate-fade-up flex items-center gap-3">
            <span className="rule-accent" />
            <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-white/80">
              RE/MAX Realtron · Scarborough & GTA
            </span>
          </div>

          <h1
            className="animate-fade-up mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight"
            style={{ animationDelay: "80ms" }}
          >
            Helping families find the perfect place to call home.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed"
            style={{ animationDelay: "160ms" }}
          >
            Trusted REALTORS® serving Scarborough, Toronto and the Greater Toronto Area
            with honesty, expertise and exceptional service.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-remax px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-remax-dark hover:translate-y-[-1px] hover:shadow-xl"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 backdrop-blur px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-white hover:text-charcoal"
            >
              View Properties
            </a>
          </div>

          <div
            className="animate-fade-up mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/20 pt-8"
            style={{ animationDelay: "320ms" }}
          >
            <div className="flex items-center gap-3">
              <div className="flex text-remax">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div>
                <div className="text-sm font-semibold">5.0 Rating</div>
                <div className="text-xs text-white/70">Google Reviews</div>
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold">217+</div>
              <div className="text-xs text-white/70">Happy Clients</div>
            </div>
            <div>
              <div className="text-sm font-semibold">10+ Years</div>
              <div className="text-xs text-white/70">GTA Experience</div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 grid place-items-center text-white/70 hover:text-white transition-colors"
        aria-label="Scroll to explore"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase mb-2">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}

/* ---------------- Section header ---------------- */

function SectionHeader({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div
      data-reveal
      className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}
    >
      <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="rule-accent" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.1] tracking-tight text-charcoal">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 text-graphite text-base sm:text-lg leading-relaxed">{intro}</p>
      )}
    </div>
  );
}

/* ---------------- About ---------------- */

function About() {
  const stats = [
    { value: "217+", label: "Happy Clients" },
    { value: "10+", label: "Years Experience" },
    { value: "5.0★", label: "Google Rating" },
    { value: "24/7", label: "Client Support" },
  ];
  return (
    <section id="about" className="relative py-24 md:py-32 bg-white">
      <div className="container-lux grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div data-reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-cream aspect-[4/5]">
            <img
              src={agentsPortrait}
              alt="David and Sonia Samuel, REALTORS"
              className="h-full w-full object-cover transition-transform duration-[1500ms] hover:scale-[1.04]"
              loading="lazy"
              width={1200}
              height={1400}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="About"
            title="Meet David & Sonia Samuel"
            intro="With more than a decade of experience across the Greater Toronto Area, David and Sonia are dedicated REALTORS® who help families buy and sell homes with clarity, confidence and care."
          />
          <div data-reveal className="mt-6 space-y-4 text-graphite leading-relaxed">
            <p>
              As a husband-and-wife team, our practice is built on honesty, local
              knowledge and personalized guidance. We take the time to understand every
              client's story — first-time buyers, growing families, investors and
              newcomers to Canada — and translate it into a thoughtful, well-executed plan.
            </p>
            <p>
              Backed by RE/MAX Realtron, we combine boutique attention with the reach of
              one of Canada's most respected brokerages. Every listing, every showing and
              every negotiation is handled with the same discipline and attention to
              detail.
            </p>
          </div>

          <div data-reveal className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="border-t border-hairline pt-5">
                <div className="font-display text-3xl md:text-4xl font-medium text-charcoal">
                  {s.value}
                </div>
                <div className="mt-1 text-xs tracking-[0.18em] uppercase text-graphite">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */

function Services() {
  const services = [
    {
      icon: Home,
      title: "Home Buying",
      copy: "Guiding buyers to the right home with confidence, from search to closing.",
    },
    {
      icon: Key,
      title: "Home Selling",
      copy: "Professional pricing, staging advice and marketing that attracts serious buyers.",
    },
    {
      icon: Users,
      title: "First-Time Buyers",
      copy: "Patient, step-by-step guidance so your first purchase feels informed and easy.",
    },
    {
      icon: Sparkles,
      title: "Investment Properties",
      copy: "Data-driven advice for investors building long-term wealth in the GTA.",
    },
    {
      icon: Search,
      title: "Market Evaluation",
      copy: "Accurate, professional home valuations grounded in real neighbourhood data.",
    },
    {
      icon: Star,
      title: "Negotiation Expertise",
      copy: "Skilled negotiation to secure the best possible outcome on every deal.",
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-cream">
      <div className="container-lux">
        <SectionHeader
          eyebrow="Services"
          title="A full-service real estate practice"
          intro="Every service is delivered with the same care, discretion and market insight our clients have relied on for more than a decade."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 60}ms` }}
              className="group relative rounded-2xl border border-hairline bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] hover:border-transparent"
            >
              <div className="mb-8 grid h-11 w-11 place-items-center rounded-full border border-hairline text-remax transition-colors group-hover:border-remax">
                <s.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl font-medium text-charcoal">{s.title}</h3>
              <p className="mt-3 text-graphite leading-relaxed text-[15px]">{s.copy}</p>
              <div className="mt-8 flex items-center gap-2 text-sm font-medium text-charcoal opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Properties ---------------- */

function Properties({ onRequestViewing }: { onRequestViewing: (slug: string) => void }) {
  return (
    <section id="properties" className="py-24 md:py-32 bg-white">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="Featured Properties"
            title="A curated selection of homes."
            intro="A snapshot of active and recently listed homes we're representing across the GTA. Reach out for a private tour."
          />
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-charcoal hover:text-remax transition-colors"
          >
            Request full inventory <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6">
          {properties.map((p, i) => (
            <article
              key={p.slug}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-hairline transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)]"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-cream">
                <img
                  src={p.image}
                  alt={`${p.title} in ${p.location}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]"
                  width={1200}
                  height={912}
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-charcoal">
                    {p.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-graphite">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {p.location}
                </div>
                <h3 className="mt-2 font-display text-xl text-charcoal leading-tight">
                  {p.title}
                </h3>
                <div className="mt-3 font-display text-2xl text-remax">{p.price}</div>

                <div className="mt-5 flex items-center gap-5 text-sm text-graphite border-t border-hairline pt-4">
                  <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" strokeWidth={1.5} />{p.beds}</span>
                  <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" strokeWidth={1.5} />{p.baths}</span>
                  <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" strokeWidth={1.5} />{p.sqft} ft²</span>
                </div>

                <button
                  onClick={() => onRequestViewing(p.slug)}
                  className="mt-6 inline-flex items-center justify-between gap-2 text-sm font-medium text-charcoal group/link"
                >
                  <span className="border-b border-charcoal/30 pb-0.5 group-hover/link:border-remax group-hover/link:text-remax transition-colors">
                    Request a viewing
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1 group-hover/link:text-remax" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-14 rounded-2xl border border-hairline bg-cream p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div>
            <div className="eyebrow text-remax">Looking for something specific?</div>
            <h3 className="mt-3 font-display text-2xl md:text-3xl text-charcoal max-w-xl leading-tight">
              We'll build you a private shortlist matched to your budget and neighbourhood.
            </h3>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-medium text-white hover:bg-ink transition-colors shrink-0"
          >
            Start your search <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Choose Us ---------------- */

function WhyUs() {
  const reasons = [
    "Honest Advice",
    "Clear Communication",
    "Local Market Knowledge",
    "Personalized Strategy",
    "Strong Negotiation Skills",
    "Family-Oriented Service",
    "Responsive Support",
    "Proven Track Record",
  ];
  return (
    <section id="why-us" className="py-24 md:py-32 bg-white">
      <div className="container-lux grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div data-reveal className="lg:col-span-6 order-2 lg:order-1">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="A modern approach, grounded in trust."
            intro="Real estate is one of the biggest decisions a family makes. We treat it that way — with steady advice, transparent process and a standard of service you'll happily recommend."
          />

          <ul className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 py-2 border-b border-hairline">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-remax/10 text-remax">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-charcoal text-[15px]">{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="lg:col-span-6 order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-cream">
            <img
              src={interiorLiving}
              alt="Modern luxury home interior"
              className="h-full w-full object-cover transition-transform duration-[1500ms] hover:scale-[1.04]"
              loading="lazy"
              width={1400}
              height={1400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */

function Testimonials() {
  const reviews = [
    {
      quote:
        "We have known David and his family for over 10 years. Their professionalism, market knowledge and attention to detail made the entire process seamless.",
      name: "Tofi Rahman",
    },
    {
      quote:
        "David and Sonia made buying our first home an incredible experience. They understood every emotion involved and guided us every step of the way.",
      name: "Deepika Gupta",
    },
    {
      quote:
        "They were supportive, knowledgeable and genuinely cared about finding the perfect home for us. We couldn't have asked for better realtors.",
      name: "Sandeep Redrouth",
    },
  ];

  const [idx, setIdx] = useState(0);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-cream">
      <div className="container-lux">
        <SectionHeader
          eyebrow="Testimonials"
          title="What our clients say"
          center
        />

        <div data-reveal className="mt-14 max-w-3xl mx-auto">
          <div className="relative rounded-2xl bg-white border border-hairline p-8 md:p-14 text-center">
            <Quote className="mx-auto h-8 w-8 text-remax" strokeWidth={1.5} />
            <p className="mt-6 font-display text-xl md:text-2xl leading-relaxed text-charcoal">
              "{reviews[idx].quote}"
            </p>
            <div className="mt-8 flex items-center justify-center gap-1 text-remax">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="mt-4 text-sm font-medium text-charcoal">
              — {reviews[idx].name}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === idx ? "w-8 bg-remax" : "w-4 bg-hairline hover:bg-graphite"
                }`}
              />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 border-t border-hairline pt-8">
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-charcoal">5.0</div>
              <div className="flex justify-center gap-0.5 text-remax mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-graphite">
                Google Rating
              </div>
            </div>
            <div className="h-10 w-px bg-hairline" />
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-charcoal">217</div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-graphite">
                Verified Reviews
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Buying / Selling process ---------------- */

function ProcessTimeline({
  id,
  eyebrow,
  title,
  intro,
  steps,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: { title: string; copy: string }[];
}) {
  return (
    <section id={id} className="py-24 md:py-32 bg-white">
      <div className="container-lux">
        <SectionHeader eyebrow={eyebrow} title={title} intro={intro} />

        <div className="mt-16 relative">
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-hairline -translate-x-1/2" />
          <div className="space-y-8 md:space-y-14">
            {steps.map((s, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={s.title}
                  data-reveal
                  className="md:grid md:grid-cols-2 md:gap-16 items-center"
                >
                  <div className={`${left ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"}`}>
                    <div className="eyebrow text-remax">Step {String(i + 1).padStart(2, "0")}</div>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl font-medium text-charcoal">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-graphite leading-relaxed max-w-md md:ml-auto md:mr-0"
                       style={left ? { marginLeft: "auto" } : undefined}>
                      {s.copy}
                    </p>
                  </div>
                  <div className="hidden md:flex justify-center relative">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white border border-hairline text-remax font-medium text-sm">
                      {i + 1}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function BuyingProcess() {
  return (
    <ProcessTimeline
      id="buying"
      eyebrow="Buying Process"
      title="A clear path to your new home"
      intro="Every purchase is different — the framework isn't. We keep you informed and in control at every stage."
      steps={[
        { title: "Consultation", copy: "We start by understanding your goals, budget and timeline." },
        { title: "Property Search", copy: "Curated listings that match what actually matters to you." },
        { title: "Home Tours", copy: "Scheduled, focused tours with honest feedback on every property." },
        { title: "Offer & Negotiation", copy: "Strategic offers and skilled negotiation on your behalf." },
        { title: "Closing", copy: "Paperwork, inspections and legal steps handled end to end." },
        { title: "Move Into Your New Home", copy: "Keys in hand — and a team you can call long after closing." },
      ]}
    />
  );
}

function SellingProcess() {
  return (
    <section className="bg-cream">
      <ProcessTimeline
        id="selling"
        eyebrow="Selling Process"
        title="Selling with strategy and care"
        intro="Presentation, positioning and negotiation — a considered process designed to maximize your outcome."
        steps={[
          { title: "Home Evaluation", copy: "Accurate, market-informed pricing based on real comparable sales." },
          { title: "Professional Photography", copy: "Editorial-quality photography that shows your home at its best." },
          { title: "Marketing", copy: "Targeted marketing across trusted online and print channels." },
          { title: "Showings", copy: "Managed showings with feedback loops and buyer qualification." },
          { title: "Negotiation", copy: "We negotiate hard on price, terms and conditions." },
          { title: "Successful Sale", copy: "A smooth close and a happy handover to the next owner." },
        ]}
      />
    </section>
  );
}

/* ---------------- FAQ ---------------- */

function FAQ() {
  const items = [
    {
      q: "How do I start buying my first home?",
      a: "Book a free consultation. We'll walk you through mortgage pre-approval, budgeting, and the neighbourhoods that best match your goals.",
    },
    {
      q: "How much is my home worth?",
      a: "We provide a professional, no-obligation home evaluation using recent comparable sales and current market conditions in your area.",
    },
    {
      q: "How long does the selling process take?",
      a: "Most homes sell within 30–60 days from listing to close, though timing depends on price positioning, condition and market conditions.",
    },
    {
      q: "Do you help first-time buyers?",
      a: "Absolutely — first-time buyers are a large part of our practice. We'll guide you through every step and every government program you qualify for.",
    },
    {
      q: "Which areas do you serve?",
      a: "Scarborough, Toronto and the entire Greater Toronto Area, including Markham, Pickering, Ajax, Whitby and surrounding communities.",
    },
    {
      q: "How can I schedule a consultation?",
      a: "Call us at (416) 578-3536 or use the contact form below. We reply within one business day, often the same day.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32 bg-white">
      <div className="container-lux max-w-3xl">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently asked questions"
          center
        />
        <div data-reveal className="mt-12 divide-y divide-hairline border-y border-hairline">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg md:text-xl text-charcoal">
                    {it.q}
                  </span>
                  <span className="shrink-0 grid h-8 w-8 place-items-center rounded-full border border-hairline text-charcoal">
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-graphite leading-relaxed max-w-2xl">{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA band ---------------- */

function CTABand() {
  return (
    <section className="relative py-20 md:py-28 bg-charcoal text-white overflow-hidden">
      <img
        src={interiorBedroom}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="lazy"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/60" />
      <div className="relative container-lux max-w-3xl text-center">
        <span className="rule-accent" />
        <h2 className="mt-5 font-display text-3xl md:text-5xl font-medium leading-[1.1]">
          Ready to find your next home?
        </h2>
        <p className="mt-5 text-white/80 max-w-xl mx-auto">
          Whether you're buying, selling or just exploring the market, a short conversation
          is the best place to start.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-remax px-7 py-3.5 text-sm font-medium text-white hover:bg-remax-dark transition-colors"
          >
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="tel:+14165783536"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white hover:bg-white hover:text-charcoal transition-colors"
          >
            <Phone className="h-4 w-4" /> (416) 578-3536
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

function Contact({
  selectedPropertySlug,
  onClearProperty,
}: {
  selectedPropertySlug: string | null;
  onClearProperty: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const selectedProperty = properties.find((p) => p.slug === selectedPropertySlug) ?? null;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      intent: String(fd.get("intent") ?? "Buy a Home"),
      message: String(fd.get("message") ?? ""),
      property_slug: selectedPropertySlug ?? "",
    };

    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your details");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      intent: parsed.data.intent,
      message: parsed.data.message || null,
      property_slug: parsed.data.property_slug || null,
      source: "website",
    });
    setSubmitting(false);

    if (error) {
      console.error(error);
      toast.error("Something went wrong. Please call us at (416) 578-3536.");
      return;
    }

    toast.success("Thanks — we'll be in touch within one business day.");
    setSent(true);
    formRef.current?.reset();
    onClearProperty();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="container-lux grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div data-reveal className="lg:col-span-5">
          <SectionHeader
            eyebrow="Contact"
            title="Let's start a conversation."
            intro="Reach out for a private consultation. We'll respond within one business day."
          />

          <div className="mt-10 space-y-6">
            {[
              {
                icon: MapPin,
                label: "Office",
                lines: ["885 Progress Ave #209", "Scarborough, ON M1H 2X7, Canada"],
              },
              {
                icon: Phone,
                label: "Phone",
                lines: ["+1 (416) 578-3536"],
              },
              {
                icon: Mail,
                label: "Availability",
                lines: ["Open 24 Hours"],
              },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-4 pb-6 border-b border-hairline">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline text-remax">
                  <row.icon className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-graphite">
                    {row.label}
                  </div>
                  {row.lines.map((l) => (
                    <div key={l} className="text-charcoal mt-1">
                      {l}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex items-center gap-4">
              <div className="flex text-remax">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="text-sm text-graphite">
                <span className="font-semibold text-charcoal">5.0</span> · 217 Google Reviews
              </div>
            </div>
          </div>
        </div>

        <div data-reveal className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={submit}
            className="rounded-2xl border border-hairline bg-cream p-6 md:p-10"
          >
            {selectedProperty && (
              <div className="mb-6 flex items-start gap-4 rounded-xl border border-remax/30 bg-white p-4">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="h-16 w-20 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-[0.18em] text-remax">
                    Enquiring about
                  </div>
                  <div className="mt-1 font-display text-base text-charcoal truncate">
                    {selectedProperty.title}
                  </div>
                  <div className="text-xs text-graphite truncate">
                    {selectedProperty.location} · {selectedProperty.price}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClearProperty}
                  aria-label="Clear property"
                  className="shrink-0 grid h-8 w-8 place-items-center rounded-full text-graphite hover:text-charcoal hover:bg-cream transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" name="name" placeholder="Your name" required />
              <Field label="Email" name="email" type="email" placeholder="Your email" required />
              <Field label="Phone" name="phone" placeholder="Your phone number" />
              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-graphite">
                  I am looking to
                </label>
                <div className="mt-2 relative">
                  <select
                    name="intent"
                    key={selectedPropertySlug ?? "none"}
                    className="w-full appearance-none rounded-xl border border-hairline bg-white px-4 py-3.5 pr-10 text-charcoal focus:outline-none focus:border-remax transition-colors"
                    defaultValue={selectedProperty ? "Book a Viewing" : "Buy a Home"}
                  >
                    <option>Buy a Home</option>
                    <option>Sell a Home</option>
                    <option>Book a Viewing</option>
                    <option>Investment Advice</option>
                    <option>Home Evaluation</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-graphite" />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className="text-xs uppercase tracking-[0.18em] text-graphite">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="How can we help you?"
                className="mt-2 w-full rounded-xl border border-hairline bg-white px-4 py-3.5 text-charcoal focus:outline-none focus:border-remax transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-remax px-6 py-4 text-sm font-medium text-white transition-all hover:bg-remax-dark hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed sm:w-auto"
            >
              {submitting
                ? "Sending…"
                : sent
                ? "Message sent — we'll be in touch"
                : "Send Message"}
              {!submitting && !sent && <ArrowRight className="h-4 w-4" />}
            </button>
            <p className="mt-4 text-xs text-graphite">
              By submitting, you agree to be contacted about your inquiry. Your information is stored securely and never shared.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.18em] text-graphite">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-hairline bg-white px-4 py-3.5 text-charcoal placeholder:text-graphite/60 focus:outline-none focus:border-remax transition-colors"
      />
    </div>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-lux py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-semibold text-white">DS</span>
            <span className="text-[10px] font-medium tracking-[0.28em] uppercase text-white/60">
              Home Expert
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed max-w-xs">
            David & Sonia Samuel, REALTORS® with RE/MAX Realtron. Helping families find
            the perfect place to call home across the GTA.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="text-xs uppercase tracking-[0.22em] text-white/50">Quick Links</div>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.slice(0, 6).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.22em] text-white/50">Contact</div>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
              <span>885 Progress Ave #209, Scarborough, ON M1H 2X7</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0 mt-0.5" />
              <span>+1 (416) 578-3536</span>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 mt-0.5" />
              <span>Open 24 Hours</span>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.22em] text-white/50">Follow</div>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-remax hover:border-remax transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-white/10 px-4 py-3 text-xs text-white/60">
            RE/MAX Realtron Realty Inc., Brokerage
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© 2026 DS Home Expert · David & Sonia Samuel, REALTORS®</div>
          <div>All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
