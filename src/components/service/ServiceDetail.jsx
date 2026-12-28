// src/components/service/ServiceDetail.jsx
// Demo-styled service template. Every /service/<slug> page renders the SAME
// lighter section set as the demo page, but driven by each service's own data
// in @/data/services. Sections render only when their data exists, so a service
// missing (e.g.) a testimonial or socialPlatforms simply skips that block.
//
// Section order (mirrors the demo page):
//   Hero → Pain points → Offerings grid → Process → Why us (+case study)
//   → [Social platforms] → Reviews → FAQ → Related → Footer CTA

import React from "react";
import { usePageContext } from "vike-react/usePageContext";
import { SERVICES } from "@/data/services";
import {
  ArrowLeft,
  EyeOff,
  FileX2,
  LineChart,
  Lock,
  Search,
  Target,
  FileText,
  PenTool,
  Link2,
  MapPin,
  ShoppingCart,
  BarChart3,
  Layers,
  Settings,
  Briefcase,
  Globe,
  Gauge,
  Building2,
  TrendingUp,
  Calculator,
  Megaphone,
  Users2,
  Zap,
  Users,
  ShieldCheck,
  Plug,
  Wallet,
  ClipboardCheck,
  Truck,
  Headphones,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import DemoHero from "@/components/DemoHero";
import PainPoints from "@/components/demo/PainPoints";
import ServicesGrid from "@/components/demo/ServicesGrid";
import DemoProcess from "@/components/demo/DemoProcess";
import WhyChooseUs from "@/components/demo/WhyChooseUs";
import Testimonial from "@/components/demo/Testimonial";
import RelatedServices from "@/components/demo/RelatedServices";
import ServiceSchema from "@/components/service/ServiceSchema";
import CosmicBg from "@/components/ui/CosmicBg";
import GoogleReviews from "../GoogleReviews";

// Icon pools — data points carry no icons, so we cycle a sensible set by index.
const PAIN_ICONS = [EyeOff, FileX2, LineChart, Lock];
const OFFER_ICONS = [
  Search,
  Target,
  FileText,
  PenTool,
  Link2,
  MapPin,
  ShoppingCart,
  BarChart3,
  Layers,
  Settings,
];

// Icons for new generic card sections (examples, measurement, solutions)
const SECTION_ICONS = [Briefcase, Globe, Building2, ShoppingCart, Users2, Gauge, TrendingUp, Calculator, Megaphone];

// Icons for custom software sections
const BENEFIT_ICONS = [Zap, Users, ShieldCheck, Plug, Wallet];
const USECASE_ICONS = [Truck, Headphones, Building2, Briefcase];

const CONTACT = "/contact";

export default function ServiceDetail() {
  const { routeParams } = usePageContext();
  const slug = routeParams?.slug;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div>
        <Header />
        <section className="mx-auto max-w-3xl px-6 py-24">
          <p className="text-slate-700">Service not found.</p>
          <a
            href="/service"
            className="mt-3 inline-flex items-center gap-2 font-semibold text-[#0037CA] no-underline"
          >
            <ArrowLeft size={16} /> Back to all services
          </a>
        </section>
        <Footer />
      </div>
    );
  }

  const {
    name,
    accent,
    tagline,
    heroHeadline,
    heroTagline,
    heroSubline,
    painPoints,
    offerings,
    items = [],
    process = [],
    processIntro,
    processTitle,
    whyChooseUs,
    caseStudy,
    socialPlatforms,
    testimonial,
    testimonials,
    faqs = [],
    faqTitle,
    cta,
    related,
    customBenefits,
    rightChoice,
    useCases,
    evaluation,
    heroSublineLink,
    seoExamples,
    seoMeasurement,
    perfMeasurement,
    perfExamples,
    webSolutions,
    webMeasurement,
    smmExamples,
    smmMeasurement,
  } = service;

  // ── Map service data → demo-component props ───────────────────────────────
  const pains = painPoints?.points?.map((p, i) => ({
    icon: PAIN_ICONS[i % PAIN_ICONS.length],
    title: p.title,
    body: p.desc,
  }));

  const offeringServices =
    offerings?.points?.map((o, i) => ({
      title: o.title,
      body: o.desc,
      href: CONTACT,
      Icon: OFFER_ICONS[i % OFFER_ICONS.length],
    })) ||
    (items.length
      ? items.map((it, i) => ({
          title: it,
          body: "",
          href: CONTACT,
          Icon: OFFER_ICONS[i % OFFER_ICONS.length],
        }))
      : null);

  const steps = process.map((step, i) => ({
    n: String(i + 1).padStart(2, "0"),
    title: step.title,
    body: step.desc,
  }));

  const values = whyChooseUs?.points?.map((w) => ({
    title: w.title,
    body: w.desc,
  }));

  // Pass the service's freeform case study straight through — the updated
  // WhyChooseUs handles {industry, problem, whatWeDid, result} natively.
  const caseStudyProp = caseStudy
    ? { ...caseStudy, timeframe: caseStudy.timeframe || "Client result" }
    : null;

  const tItem = testimonial || testimonials?.[0] || null;

  const relatedFromData = (related || [])
    .map((r) => {
      const s = SERVICES.find((x) => x.slug === r.slug);
      return s
        ? { name: s.name, benefit: r.desc || s.tagline, href: s.href }
        : null;
    })
    .filter(Boolean);
  const relatedFallback = SERVICES.filter((s) => s.slug !== slug)
    .slice(0, 3)
    .map((s) => ({ name: s.name, benefit: s.tagline, href: s.href }));
  const relatedList = relatedFromData.length
    ? relatedFromData
    : relatedFallback;

  return (
    <div>
      <ServiceSchema service={service} />
      <Header />

      {/* 01 — Hero */}
      <DemoHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/service" },
          { label: name },
        ]}
        title={heroHeadline || name}
        tagline={heroTagline}
        subtitle={heroSubline || tagline}
        subtitleLink={heroSublineLink}
        primaryCta={{ label: "Request a Free Strategy Call", href: CONTACT }}
        accentColor={accent || "#22D3EE"}
      />

      {/* 02 — Pain points */}
      {pains?.length > 0 && (
        <PainPoints
          title={painPoints.title}
          subtitle={painPoints.intro}
          pains={pains}
        />
      )}

      {/* 03 — Offerings grid */}
      {offeringServices?.length > 0 && (
        <ServicesGrid
          eyebrow="WHAT WE PROVIDE"
          title={offerings?.title || "What's included"}
          subtitle={offerings?.subtitle || ""}
          services={offeringServices}
        />
      )}

      {/* 03b — Custom Benefits (only renders when customBenefits exists) */}
      {customBenefits?.points?.length > 0 && (
        <section className="relative py-20 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4 md:text-4xl">
              {customBenefits.title}
            </h2>
            {customBenefits.intro && (
              <p className="mx-auto max-w-3xl text-center text-lg text-muted-foreground mb-12">
                {customBenefits.intro}
              </p>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {customBenefits.points.map((b, i) => {
                const BIcon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                      <BIcon className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="mb-3 text-lg font-semibold">{b.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {b.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 03c — Right Choice (only renders when rightChoice exists) */}
      {rightChoice && (
        <section className="relative py-16 px-6">
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
              <ClipboardCheck className="h-6 w-6 text-amber-400" />
            </div>
            <h2 className="text-3xl font-bold text-center mb-6 md:text-4xl">
              {rightChoice.title}
            </h2>
            {rightChoice.body.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="mb-4 text-lg leading-relaxed text-muted-foreground text-center"
              >
                {para}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 03d — Use Cases (only renders when useCases exists) */}
      {useCases?.points?.length > 0 && (
        <section className="relative py-20 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4 md:text-4xl">
              {useCases.title}
            </h2>
            {useCases.intro && (
              <p className="mx-auto max-w-3xl text-center text-lg text-muted-foreground mb-12">
                {useCases.intro}
              </p>
            )}
            <div className="grid gap-6 md:grid-cols-2">
              {useCases.points.map((uc, i) => {
                const UIcon = USECASE_ICONS[i % USECASE_ICONS.length];
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                      <UIcon className="h-5 w-5 text-emerald-400" />
                    </div>
                    <h3 className="mb-3 text-lg font-semibold">{uc.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {uc.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 03e — Evaluation (only renders when evaluation exists) */}
      {evaluation && (
        <section className="relative py-16 px-6">
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/10">
              <Gauge className="h-6 w-6 text-violet-400" />
            </div>
            <h2 className="text-3xl font-bold text-center mb-6 md:text-4xl">
              {evaluation.title}
            </h2>
            {evaluation.body.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="mb-4 text-lg leading-relaxed text-muted-foreground text-center"
              >
                {para}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Generic card sections — examples, measurement, solutions
          Each renders only when its data field exists on the service. */}
      {[seoExamples, perfExamples, smmExamples, webSolutions].filter(Boolean).map((section, si) => (
        <section key={`cards-${si}`} className="relative py-20 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4 md:text-4xl">
              {section.title}
            </h2>
            {section.intro && (
              <p className="mx-auto max-w-3xl text-center text-lg text-muted-foreground mb-12">
                {section.intro}
              </p>
            )}
            <div className={`grid gap-6 ${section.points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
              {section.points.map((item, i) => {
                const Icon = SECTION_ICONS[i % SECTION_ICONS.length];
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                      <Icon size={20} className="text-blue-400" />
                    </div>
                    <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Generic text sections — measurement / evaluation blocks */}
      {[seoMeasurement, perfMeasurement, webMeasurement, smmMeasurement].filter(Boolean).map((section, si) => {
        // Some have points (like perfMeasurement), others have body text
        if (section.points) {
          return (
            <section key={`meas-${si}`} className="relative py-20 px-6">
              <div className="mx-auto max-w-6xl">
                <h2 className="text-3xl font-bold text-center mb-4 md:text-4xl">
                  {section.title}
                </h2>
                {section.intro && (
                  <p className="mx-auto max-w-3xl text-center text-lg text-muted-foreground mb-12">
                    {section.intro}
                  </p>
                )}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {section.points.map((item, i) => {
                    const Icon = SECTION_ICONS[(i + 3) % SECTION_ICONS.length];
                    return (
                      <div
                        key={i}
                        className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                          <Icon size={20} className="text-emerald-400" />
                        </div>
                        <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        }
        return (
          <section key={`meas-${si}`} className="relative py-16 px-6">
            <div className="mx-auto max-w-4xl">
              <div className="mb-6 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <Gauge size={24} className="text-cyan-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-center mb-6 md:text-4xl">
                {section.title}
              </h2>
              {section.body.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className="mb-4 text-lg leading-relaxed text-muted-foreground text-center"
                >
                  {para}
                </p>
              ))}
            </div>
          </section>
        );
      })}

      {/* 04 — Process */}
      {steps.length > 0 && (
        <DemoProcess
          subtitle={processTitle || `Our ${name} process — step by step`}
          promo={{
            eyebrow: "HOW WE WORK",
            heading: "A proven, repeatable path to results",
            body:
              processIntro ||
              "A scientific, data-driven process so every client gets consistent, measurable results.",
            cta: { label: "Book a Free Audit", href: CONTACT },
            image: "",
          }}
          steps={steps}
        />
      )}

      {/* 05 — Why choose us (+ optional case study) */}
      {(values?.length > 0 || caseStudyProp) && (
        <WhyChooseUs
          eyebrow="WHY CHOOSE US"
          title={whyChooseUs?.title || "Why choose us"}
          values={values || []}
          caseStudy={caseStudyProp}
        />
      )}

      {/* Social media platforms — only renders when the service defines it */}
      {socialPlatforms?.items?.length > 0 && (
        <section className="pt-12">
          <h2 className="text-[40px] font-bold text-center">
            {socialPlatforms.title || "Platforms We Manage"}
          </h2>
          <div className="mx-auto my-6 flex max-w-4xl flex-wrap items-center justify-center gap-3 rounded-full bg-blue-100/80 p-4">
            {socialPlatforms.items.map((p) => (
              <div
                key={p.name}
                className="flex gap-2 rounded-full bg-white px-4 py-2"
              >
                {p.icon && (
                  <img src={p.icon} alt={p.name} className="h-6 w-6" />
                )}
                <p className="font-medium">{p.name}</p>
              </div>
            ))}
          </div>
          {socialPlatforms.note && (
            <p className="mx-auto max-w-3xl text-center text-lg">
              {socialPlatforms.note}
            </p>
          )}
        </section>
      )}

      {/* 06 — Reviews (Testimonial available as an alternative) */}
      {/* {tItem && (
        <Testimonial quote={tItem.quote} name={tItem.author} role={tItem.role} company="" />
      )} */}
      <GoogleReviews />

      {/* 07 — FAQ */}
      {faqs.length > 0 && (
        <FaqSection
          faqs={faqs}
          title={faqTitle || `${name} — FAQs`}
          subtitle=""
        />
      )}

      {/* 08 — Related services */}
      <RelatedServices title="Explore related services" services={relatedList} />

      <Footer
        ctaProps={{
          title: cta?.title || "Ready to grow?",
          substitle: cta?.ctaLabel ? "" : "Stop guessing. Start growing with data.",
          description:
            cta?.subtitle ||
            "Schedule a free 30-min strategy call. No pitch deck. No lock-in. Just a real conversation about what will move the needle for your business.",
          primaryLabel: cta?.ctaLabel || "Request a Free Strategy Call",
        }}
      />
    </div>
  );
}
