import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { categories, type L, type Link, type Locale, type Project, type ProjectImage } from "@/content/types";
import { ui } from "@/content/ui";
import { s } from "@/i18n/strings";

/**
 * Show the "Simple version" buttons (room HUD + Start menu)? Hidden for now.
 * The /simple pages are still generated and listed in the sitemap; set to true to bring the buttons back.
 */
export const SHOW_SIMPLE_LINK = false;

/** Plain, crawlable version of the portfolio (generated at build time by the `seo` Vite plugin). */
export const simpleHref = (locale: Locale) => (locale === "ar" ? "/simple/ar/" : "/simple/");

/** Adapted from portfolio-v2/src/lib/site.ts, without the Next.js and particle-scene parts. */
export const cvFiles = {
  en: "/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer.pdf",
  ar: "/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer_AR.pdf",
} satisfies Record<Locale, string>;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** Folders of the Projects app: the flagships, then the others by their main category. The order inside is the one in projects.ts. */
export const projectGroups: { title: L; items: Project[] }[] = [
  { title: s.groups.flagship, items: projects.filter((p) => p.flagship) },
  ...categories.map((c) => ({ title: ui.categories[c], items: projects.filter((p) => !p.flagship && p.categories[0] === c) })),
].filter((g) => g.items.length > 0);

/** Pages of MSS Hub exist once per language: an Arabic visitor gets the Arabic one. */
export const localHref = (link: Pick<Link, "href" | "hrefAr">, locale: Locale) =>
  locale === "ar" ? (link.hrefAr ?? link.href.replace(/^(https:\/\/mss\.[^/]+)\/en(?=\/|$)/, "$1/ar")) : link.href;

/** Some screens exist in both languages. */
export const imageSrc = (img: ProjectImage, locale: Locale) => (locale === "ar" && img.srcAr) || img.src;

export const caseStudyFor = (slug: string) => caseStudies[slug];
