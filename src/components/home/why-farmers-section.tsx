"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  BadgeCheck,
  Banknote,
  MapPin,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";

interface Point {
  Icon: LucideIcon;
  title: TranslationKey;
  text: TranslationKey;
}

const POINTS: Point[] = [
  { Icon: Tag, title: "why.p1.title", text: "why.p1.text" },
  { Icon: MapPin, title: "why.p2.title", text: "why.p2.text" },
  { Icon: BadgeCheck, title: "why.p3.title", text: "why.p3.text" },
  { Icon: Banknote, title: "why.p4.title", text: "why.p4.text" },
];

export function WhyFarmersSection(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20" aria-labelledby="why-farmers">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="why-farmers"
          eyebrow={t("why.eyebrow")}
          title={t("why.title")}
          subtitle={t("why.subtitle")}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {POINTS.map(({ Icon, title, text }: Point, index: number) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.1 }}
              className="flex h-full gap-4 rounded-xl border bg-card p-6 shadow-sm"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="mb-1 text-lg font-semibold">{t(title)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(text)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl space-y-2">
            <h3 className="text-2xl font-bold sm:text-3xl">{t("cta.title")}</h3>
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
        </motion.div>
      </div>
    </section>
  );
}
