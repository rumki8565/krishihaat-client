"use client";

import { motion } from "motion/react";
import {
  CreditCard,
  Scale,
  Search,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";

interface Step {
  Icon: LucideIcon;
  title: TranslationKey;
  text: TranslationKey;
}

const STEPS: Step[] = [
  { Icon: Search, title: "how.step1.title", text: "how.step1.text" },
  { Icon: Scale, title: "how.step2.title", text: "how.step2.text" },
  { Icon: CreditCard, title: "how.step3.title", text: "how.step3.text" },
  { Icon: Truck, title: "how.step4.title", text: "how.step4.text" },
];

export function HowItWorksSection(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <section
      className="border-y bg-muted/40 py-16 sm:py-20"
      aria-labelledby="how-it-works"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="how-it-works"
          eyebrow={t("how.eyebrow")}
          title={t("how.title")}
          subtitle={t("how.subtitle")}
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ Icon, title, text }: Step, index: number) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative h-full rounded-xl border bg-card p-6 shadow-sm"
            >
              <span className="absolute right-5 top-4 text-4xl font-bold text-primary/15">
                {index + 1}
              </span>
              <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="size-6" />
              </span>
              <h3 className="mb-2 text-lg font-semibold">{t(title)}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(text)}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
