"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ChevronDown,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";

interface Fact {
  value: TranslationKey;
  label: TranslationKey;
}

const FACTS: Fact[] = [
  { value: "about.fact1.value", label: "about.fact1.label" },
  { value: "about.fact2.value", label: "about.fact2.label" },
  { value: "about.fact3.value", label: "about.fact3.label" },
];

interface Role {
  Icon: LucideIcon;
  title: TranslationKey;
  text: TranslationKey;
}

const ROLES: Role[] = [
  {
    Icon: ShoppingBasket,
    title: "about.roles.buyer.title",
    text: "about.roles.buyer.text",
  },
  {
    Icon: Sprout,
    title: "about.roles.operator.title",
    text: "about.roles.operator.text",
  },
  {
    Icon: ShieldCheck,
    title: "about.roles.admin.title",
    text: "about.roles.admin.text",
  },
];

const FARMER_STEPS: TranslationKey[] = [
  "about.farmers.step1",
  "about.farmers.step2",
  "about.farmers.step3",
  "about.farmers.step4",
];

interface Faq {
  question: TranslationKey;
  answer: TranslationKey;
}

const FAQS: Faq[] = [
  { question: "about.faq.q1", answer: "about.faq.a1" },
  { question: "about.faq.q2", answer: "about.faq.a2" },
  { question: "about.faq.q3", answer: "about.faq.a3" },
  { question: "about.faq.q4", answer: "about.faq.a4" },
  { question: "about.faq.q5", answer: "about.faq.a5" },
];

export function AboutView(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <main>
      <section className="border-b bg-gradient-to-b from-secondary/70 to-background">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("about.title")}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("about.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="about-problem">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5">
            <SectionHeading
              id="about-problem"
              align="left"
              eyebrow={t("about.problem.eyebrow")}
              title={t("about.problem.title")}
            />
            <p className="leading-relaxed text-muted-foreground">
              {t("about.problem.text")}
            </p>
            <p className="rounded-xl border-l-4 border-primary bg-secondary/50 p-4 leading-relaxed">
              {t("about.problem.solution")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {FACTS.map((fact: Fact, index: number) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="flex h-full flex-col justify-center rounded-xl border bg-card p-6 text-center shadow-sm"
              >
                <p className="text-4xl font-bold text-primary">
                  {t(fact.value)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t(fact.label)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <HowItWorksSection />

      <section className="py-16 sm:py-20" aria-labelledby="about-roles">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="about-roles"
            eyebrow={t("about.roles.eyebrow")}
            title={t("about.roles.title")}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ROLES.map(({ Icon, title, text }: Role, index: number) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="h-full space-y-3 rounded-xl border bg-card p-6 shadow-sm"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold">{t(title)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(text)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-y bg-muted/40 py-16 sm:py-20"
        aria-labelledby="about-farmers"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5">
            <SectionHeading
              id="about-farmers"
              align="left"
              eyebrow={t("about.farmers.eyebrow")}
              title={t("about.farmers.title")}
            />
            <p className="rounded-xl border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
              {t("about.farmers.note")}
            </p>
            <Button size="lg" asChild>
              <Link href="/register">{t("hero.sell")}</Link>
            </Button>
          </div>

          <ol className="space-y-4">
            {FARMER_STEPS.map((step: TranslationKey, index: number) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-xl border bg-card p-5 shadow-sm"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <p className="pt-1 leading-relaxed">{t(step)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="about-faq">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="about-faq"
            eyebrow={t("about.faq.eyebrow")}
            title={t("about.faq.title")}
          />
          <div className="mt-10 space-y-3">
            {FAQS.map((faq: Faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border bg-card shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {t(faq.question)}
                  <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted-foreground">
                  {t(faq.answer)}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">{t("cta.title")}</h2>
              <p className="text-primary-foreground/85">{t("cta.text")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">{t("hero.sell")}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href="/batches">{t("hero.browse")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
