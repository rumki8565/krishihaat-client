"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/layout/social-icons";
import { Logo } from "@/components/shared/logo";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";

interface FooterLink {
  href: string;
  label: TranslationKey;
}

const QUICK_LINKS: FooterLink[] = [
  { href: "/", label: "nav.home" },
  { href: "/batches", label: "nav.batches" },
  { href: "/ai-assistant", label: "nav.ai" },
  { href: "/about", label: "nav.about" },
  { href: "/register", label: "footer.sell" },
];

interface CategoryLink {
  value: string;
  label: TranslationKey;
}

// "value" is exactly the category name saved in the database
const CATEGORIES: CategoryLink[] = [
  { value: "Fruit", label: "category.fruit" },
  { value: "Vegetable", label: "category.vegetable" },
  { value: "Rice & Grain", label: "category.rice" },
  { value: "Fish", label: "category.fish" },
  { value: "Honey & Dairy", label: "category.honey" },
  { value: "Spice", label: "category.spice" },
];

interface SocialLink {
  label: string;
  href: string;
  Icon: (props: { className?: string }) => React.JSX.Element;
}

const SOCIAL_LINKS: SocialLink[] = [
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
];

const LINK_CLASS =
  "text-sm text-muted-foreground transition-colors hover:text-primary";
const HEADING_CLASS =
  "mb-4 text-sm font-semibold uppercase tracking-wide text-foreground";

export function Footer(): React.JSX.Element {
  const { t } = useLanguage();
  const year: number = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm font-medium text-primary">
            {t("brand.tagline")}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("footer.about")}
          </p>
          <div>
            <p className="mb-2 text-sm font-semibold">{t("footer.followUs")}</p>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ label, href, Icon }: SocialLink) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className={HEADING_CLASS}>{t("footer.quickLinks")}</h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((link: FooterLink) => (
              <li key={link.href}>
                <Link href={link.href} className={LINK_CLASS}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={HEADING_CLASS}>{t("footer.categories")}</h3>
          <ul className="space-y-2.5">
            {CATEGORIES.map((category: CategoryLink) => (
              <li key={category.value}>
                <Link
                  href={`/batches?category=${encodeURIComponent(category.value)}`}
                  className={LINK_CLASS}
                >
                  {t(category.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={HEADING_CLASS}>{t("footer.contact")}</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
              <a
                href="mailto:hello@krishihaat.com"
                className="hover:text-primary"
              >
                hello@krishihaat.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href="tel:+8801700000000" className="hover:text-primary">
                +880 1700-000000
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{t("footer.address")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {t("brand.name")}. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-primary">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-primary">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
