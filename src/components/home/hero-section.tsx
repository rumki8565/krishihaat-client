"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CreditCard,
  MapPin,
  Sprout,
  Truck,
  Wheat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/components/providers/language-provider";

export function HeroSection(): React.JSX.Element {
  const { t } = useLanguage();

  const chips = [
    { Icon: BadgeCheck, label: t("hero.chip1") },
    { Icon: CreditCard, label: t("hero.chip2") },
    { Icon: Truck, label: t("hero.chip3") },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-secondary/70 to-background">
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-20 top-10 size-72 rounded-full bg-primary/10 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-16 bottom-0 size-80 rounded-full bg-accent/20 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm font-medium text-primary"
            >
              <Sprout className="size-4" />
              {t("hero.eyebrow")}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" asChild>
                <Link href="/batches">
                  {t("hero.browse")}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/register">{t("hero.sell")}</Link>
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground"
            >
              {chips.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-4 text-primary" />
                  {label}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl border bg-card p-5 shadow-xl"
            >
              <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-primary">
                <Wheat className="size-20 text-white/90" />
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary">
                  {t("hero.sample.tag")}
                </span>
              </div>
              <div className="mt-4 space-y-3">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {t("hero.sample.label")}
                </p>
                <h3 className="text-lg font-semibold">
                  {t("hero.sample.title")}
                </h3>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" />
                  {t("hero.sample.farm")}
                </p>
                <Progress value={62} aria-label={t("hero.sample.left")} />
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    {t("hero.sample.left")}
                  </span>
                  <span className="font-bold text-primary">
                    {t("hero.sample.price")}
                  </span>
                </div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4 text-primary" />
                  {t("hero.sample.harvest")}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
