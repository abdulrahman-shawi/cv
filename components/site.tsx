"use client";

import { Header } from "@/components/header";
import { LangProvider, useLang } from "@/components/lang";
import {
  About,
  Blog,
  Contact,
  Footer,
  Hero,
  Marquee,
  Portfolio,
  Resume,
  Services,
  Stats,
} from "@/components/sections";
import type {
  AboutContent,
  BlogContent,
  CertificatesContent,
  ContactContent,
  HomeContent,
  HomeSharedData,
  MarqueeContent,
  PortfolioContent,
  ResumeContent,
  ServicesContent,
} from "@/lib/content-types";
import type { Dict, Lang } from "@/lib/i18n";

function buildOverrides(
  home: HomeContent,
  about: AboutContent,
  services: ServicesContent,
  portfolio: PortfolioContent,
  marquee: MarqueeContent,
  resume: ResumeContent,
  certificates: CertificatesContent,
  blog: BlogContent,
  contact: ContactContent
): Partial<Record<Lang, Partial<Dict>>> {
  const perLang = (lang: Lang): Partial<Dict> => {
    const h = home[lang];
    const a = about[lang];
    const c = contact[lang];
    return {
      hero: {
        greeting: h.greeting,
        name: h.name,
        iam: h.iam,
        roles: h.roles,
        description: h.description,
        contactBtn: h.contactBtn,
        servicesBtn: h.servicesBtn,
        downloadPdf: h.downloadPdf,
        scroll: h.scroll,
      },
      stats: h.stats,
      about: {
        label: a.label,
        title: a.title,
        bio: a.bio,
        skillsTitle: a.skillsTitle,
        skills: a.skills,
      },
      quote: a.quote,
      services: services[lang],
      portfolio: portfolio[lang],
      marquee: marquee[lang],
      resume: resume[lang],
      certificates: certificates[lang],
      blog: blog[lang],
      contact: {
        label: c.label,
        title: c.title,
        emailLabel: c.emailLabel,
        email: contact.shared.email,
        phoneLabel: c.phoneLabel,
        phone: contact.shared.phone,
        addressLabel: c.addressLabel,
        address: contact.shared.address,
        form: c.form,
      },
    };
  };
  return { ar: perLang("ar"), de: perLang("de") };
}

function WhatsAppButton() {
  const { t, lang } = useLang();
  if (typeof t.contact.phone !== "string") return null;
  const phone = t.contact.phone.trim().replace(/[\s().-]/g, "").replace(/^(?:\+|00)/, "");
  if (!/^[1-9]\d{6,14}$/.test(phone)) return null;

  const label = lang === "ar" ? "تواصل عبر واتساب" : "Kontakt über WhatsApp";

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-7 sm:right-7"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
        <path d="M8.2 7.7c.5-.3 1-.2 1.3.4l1 2c.2.4 0 .8-.4 1.1l-.5.5c.6 1.4 1.7 2.5 3.1 3.1l.5-.7c.3-.4.7-.5 1.1-.3l2 1c.6.3.7.8.4 1.3-.5.9-1.4 1.3-2.4 1.1-3.8-.8-6.7-3.7-7.5-7.5-.2-1 .3-1.8 1.4-2Z" />
      </svg>
    </a>
  );
}

function Site({ shared }: { shared: HomeSharedData }) {
  const { t } = useLang();

  return (
    <>
      <Header />
      <main>
        <Hero shared={shared} />
        <About />
        <Services />
        <Portfolio />
        <Marquee />
        <Resume />
        <Stats
          items={t.stats2}
          image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop"
        />
        <Blog />
        <Contact />
      </main>
      <Footer socials={shared.socials} />
      <WhatsAppButton />
    </>
  );
}

export function HomePage({
  home,
  about,
  services,
  portfolio,
  marquee,
  resume,
  certificates,
  blog,
  contact,
}: {
  home: HomeContent;
  about: AboutContent;
  services: ServicesContent;
  portfolio: PortfolioContent;
  marquee: MarqueeContent;
  resume: ResumeContent;
  certificates: CertificatesContent;
  blog: BlogContent;
  contact: ContactContent;
}) {
  return (
    <LangProvider
      overrides={buildOverrides(
        home,
        about,
        services,
        portfolio,
        marquee,
        resume,
        certificates,
        blog,
        contact
      )}
    >
      <Site shared={home.shared} />
    </LangProvider>
  );
}
