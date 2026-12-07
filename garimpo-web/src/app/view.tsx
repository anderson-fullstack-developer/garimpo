"use client";

import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  ArrowRight,
  BadgeEuro,
  BellRing,
  Check,
  ChevronDown,
  CopyX,
  CreditCard,
  ExternalLink,
  Filter,
  KeyRound,
  Lock,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Timer,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { APP_NAME } from "@/config/brand";
import { COUNTRIES } from "@/config/countries";
import { pt, t } from "@/i18n/pt";
import { cn } from "@/lib/utils";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const app = { app: APP_NAME };

export function Landing() {
  const L = pt.landing;

  const steps = [
    { icon: SlidersHorizontal, title: L.step1Title, text: L.step1Text },
    { icon: Send, title: L.step2Title, text: L.step2Text },
    { icon: BellRing, title: L.step3Title, text: L.step3Text },
  ];
  const features: { icon: Icon; title: string; text: string }[] = [
    { icon: Timer, title: L.feature1Title, text: L.feature1Text },
    { icon: Filter, title: L.feature2Title, text: L.feature2Text },
    { icon: Send, title: L.feature3Title, text: L.feature3Text },
    { icon: BadgeEuro, title: L.feature4Title, text: L.feature4Text },
    { icon: Tag, title: L.feature5Title, text: L.feature5Text },
    { icon: CopyX, title: L.feature6Title, text: L.feature6Text },
  ];
  const security: { icon: Icon; title: string; text: string }[] = [
    { icon: CreditCard, title: L.security1Title, text: t(L.security1Text, app) },
    { icon: KeyRound, title: L.security2Title, text: L.security2Text },
    { icon: ShieldCheck, title: L.security3Title, text: L.security3Text },
    { icon: Lock, title: L.security4Title, text: L.security4Text },
  ];
  const faq = [
    { q: L.faq1Q, a: L.faq1A },
    { q: L.faq2Q, a: L.faq2A },
    { q: L.faq3Q, a: L.faq3A },
    { q: L.faq4Q, a: L.faq4A },
    { q: L.faq5Q, a: L.faq5A },
    { q: L.faq6Q, a: L.faq6A },
  ].map(({ q, a }) => ({ q: t(q, app), a: t(a, app) }));

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" aria-label={APP_NAME}>
            <Logo />
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#como-funciona" className="transition-colors hover:text-foreground">
              {L.navHow}
            </a>
            <a href="#recursos" className="transition-colors hover:text-foreground">
              {L.navFeatures}
            </a>
            <a href="#seguranca" className="transition-colors hover:text-foreground">
              {L.navSecurity}
            </a>
            <a href="#duvidas" className="transition-colors hover:text-foreground">
              {L.navFaq}
            </a>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">{L.ctaSecondary}</Link>
            </Button>
            <Button asChild size="sm" className="shadow-sm">
              <Link href="/register">{L.ctaPrimary}</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* ---------------------------------------------------------------- hero */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden className="grid-fade absolute inset-0 -z-10" />
          <div aria-hidden className="radar-glow absolute inset-0 -z-10" />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pt-24 lg:pb-28">
            <div className="min-w-0 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="size-3.5" aria-hidden /> {L.badge}
              </span>
              <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
                {L.heroTitleStart} <span className="text-brand-gradient">{L.heroTitleAccent}</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg lg:mx-0">
                {t(L.heroSubtitle, app)}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-6 text-base shadow-lg shadow-primary/20"
                >
                  <Link href="/register">
                    {L.ctaStart} <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                  <a href="#como-funciona">{L.ctaHow}</a>
                </Button>
              </div>
              <ul className="mt-8 flex flex-col items-center gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
                {[L.assurance1, L.assurance2, L.assurance3].map((text) => (
                  <li key={text} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-primary" aria-hidden /> {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 px-2 sm:px-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-1000">
              <TelegramPreview />
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- países */}
        <section className="border-y border-border/60 bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-8 text-center sm:px-6">
            <p className="text-sm text-muted-foreground">{L.countriesTitle}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
              {COUNTRIES.map(({ code }) => (
                <li
                  key={code}
                  className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase"
                >
                  {code}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------------------------- como funciona */}
        <Section
          id="como-funciona"
          eyebrow={L.howEyebrow}
          title={L.howTitle}
          subtitle={t(L.howSubtitle, app)}
        >
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: StepIcon, title, text }, index) => (
              <li key={title} className="surface relative p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <StepIcon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------------------------------------------------------------- recursos */}
        <Section
          id="recursos"
          eyebrow={L.featuresEyebrow}
          title={L.featuresTitle}
          subtitle={L.featuresSubtitle}
          className="bg-muted/30"
        >
          <div
            className="grid overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
            style={{ gap: 1 }}
          >
            {features.map(({ icon: FeatureIcon, title, text }) => (
              <article key={title} className="bg-card p-6 sm:p-7">
                <FeatureIcon className="size-5 text-primary" strokeWidth={1.75} aria-hidden />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------------- segurança */}
        <Section
          id="seguranca"
          eyebrow={L.securityEyebrow}
          title={L.securityTitle}
          subtitle={L.securitySubtitle}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {security.map(({ icon: SecurityIcon, title, text }) => (
              <article key={title} className="surface flex gap-4 p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-muted/50">
                  <SecurityIcon
                    className="size-5 text-foreground/80"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------------- dúvidas */}
        <Section id="duvidas" eyebrow={L.faqEyebrow} title={L.faqTitle} className="bg-muted/30">
          <div className="surface mx-auto max-w-3xl divide-y divide-border px-6">
            {faq.map(({ q, a }) => (
              <details key={q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------------- chamada final */}
        <section className="px-4 py-20 sm:px-6 sm:py-24">
          <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/20 bg-card px-6 py-14 text-center shadow-[var(--shadow-lift)] sm:px-12">
            <div aria-hidden className="radar-glow absolute inset-0 -z-10" />
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              {L.finalTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{L.finalText}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="h-12 px-6 text-base shadow-lg shadow-primary/20">
                <Link href="/register">
                  {L.ctaStart} <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="h-12 px-6 text-base">
                <Link href="/login">{L.ctaSecondary}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-start">
          <div className="space-y-2">
            <Logo />
            <p className="text-sm text-muted-foreground">{L.footerTagline}</p>
            <p className="max-w-md text-xs text-muted-foreground/80">
              {t(L.footerDisclaimer, app)}
            </p>
          </div>
          <nav className="flex gap-5 text-sm text-muted-foreground">
            <Link href="/terms" className="hover:text-foreground">
              {pt.legal.terms}
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              {pt.legal.privacy}
            </Link>
            <Link href="/login" className="hover:text-foreground">
              {L.ctaSecondary}
            </Link>
          </nav>
        </div>
        <div className="border-t border-border/60">
          <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
            © {new Date().getFullYear()} {APP_NAME}. {L.footerRights}
          </p>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  className,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
            {title}
          </h2>
          {subtitle ? <p className="mt-4 text-muted-foreground text-pretty">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Pré-visualização de um aviso no Telegram (exemplo ilustrativo, no formato real das mensagens). */
function TelegramPreview() {
  const M = pt.landing.mock;
  const items = [
    {
      title: M.item1,
      price: "289,00 €",
      meta: M.item1Meta,
      perfect: true,
      tone: "from-slate-700 to-slate-900",
    },
    {
      title: M.item2,
      price: "265,00 €",
      meta: M.item2Meta,
      below: M.item2Below,
      tone: "from-rose-400 to-rose-600",
    },
    { title: M.item3, price: "340,00 €", meta: M.item3Meta, tone: "from-sky-400 to-blue-600" },
  ];
  return (
    <figure className="relative mx-auto w-full max-w-md" aria-label={M.example}>
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/15 blur-3xl"
      />

      <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_30px_80px_-20px_oklch(0.2_0.05_250/0.45)]">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="grid size-9 place-items-center rounded-full bg-primary/15">
            <BellRing className="size-4 text-primary" aria-hidden />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-sm font-semibold">{M.bot}</p>
            <p className="text-xs text-muted-foreground">{M.botSub}</p>
          </div>
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
            {M.example}
          </span>
        </div>

        <div className="space-y-3 bg-muted/40 p-4 dark:bg-background/60">
          <p className="w-fit rounded-xl rounded-tl-sm bg-card px-3 py-2 text-sm font-medium shadow-sm">
            {M.header}
          </p>
          {items.map((item) => (
            <div
              key={item.title}
              className="flex gap-3 rounded-xl rounded-tl-sm bg-card p-3 shadow-sm"
            >
              <div
                aria-hidden
                className={cn(
                  "grid size-16 shrink-0 place-items-center rounded-lg bg-gradient-to-br",
                  item.tone,
                )}
              >
                <div className="h-9 w-5 rounded-[5px] border-2 border-white/70" />
              </div>
              <div className="min-w-0 flex-1 text-[13px] leading-snug">
                {item.perfect ? (
                  <p className="mb-0.5 text-[11px] font-semibold text-perfect">{M.perfect}</p>
                ) : null}
                <p className="truncate font-medium">{item.title}</p>
                <p className="mt-0.5 font-semibold text-primary">{item.price}</p>
                {item.below ? (
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{item.below}</p>
                ) : null}
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{item.meta}</p>
              </div>
            </div>
          ))}
          <p className="flex items-center justify-center gap-1.5 rounded-xl bg-card/70 py-2 text-xs font-medium text-primary">
            {M.open} <ExternalLink className="size-3" aria-hidden />
          </p>
        </div>
      </div>

      <span className="absolute -bottom-5 left-6 hidden items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-[var(--shadow-lift)] sm:inline-flex lg:-left-6">
        <Filter className="size-3.5 text-primary" aria-hidden /> {M.chipFilter}
      </span>
      <span className="absolute -right-4 -bottom-5 hidden items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-[var(--shadow-lift)] sm:inline-flex lg:-right-6">
        <span className="size-2 rounded-full bg-primary pulse-dot" aria-hidden /> {M.chipCountries}
      </span>
    </figure>
  );
}
