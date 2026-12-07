import { prisma } from "@/lib/prisma";
import { DEFAULT_CONTENT, DEFAULT_LOCATION_COPY, DEFAULT_PAGES, DEFAULT_SITE } from "@/lib/site-defaults";

export type NavLink = { href: string; label: string };

let ensuring: Promise<void> | null = null;

export async function ensureSiteContent() {
  if (!ensuring) {
    ensuring = (async () => {
      const existing = await prisma.siteSetting.findUnique({ where: { id: "main" } });
      if (!existing) {
        await prisma.siteSetting.create({ data: DEFAULT_SITE });
      }

      for (const page of DEFAULT_PAGES) {
        await prisma.pageContent.upsert({
          where: { slug: page.slug },
          create: page,
          update: {},
        });
      }

      const itemCount = await prisma.contentItem.count();
      if (itemCount === 0) {
        await prisma.contentItem.createMany({
          data: DEFAULT_CONTENT.map((item) => ({
            kind: item.kind,
            title: item.title,
            body: item.body || "",
            href: item.href || "",
            sortOrder: item.sortOrder,
          })),
        });
      } else {
        const existing = await prisma.contentItem.findMany({
          select: { kind: true, href: true, title: true },
        });
        const seen = new Set(existing.map((item) => `${item.kind}|${item.href}|${item.title}`));
        const missing = DEFAULT_CONTENT.filter(
          (item) => !seen.has(`${item.kind}|${item.href || ""}|${item.title}`),
        );
        if (missing.length) {
          await prisma.contentItem.createMany({
            data: missing.map((item) => ({
              kind: item.kind,
              title: item.title,
              body: item.body || "",
              href: item.href || "",
              sortOrder: item.sortOrder,
            })),
          });
        }
      }

      const locations = await prisma.location.findMany();
      await Promise.all(
        locations
          .filter((loc) => !loc.description && DEFAULT_LOCATION_COPY[loc.name])
          .map((loc) =>
            prisma.location.update({
              where: { id: loc.id },
              data: { description: DEFAULT_LOCATION_COPY[loc.name] },
            }),
          ),
      );
    })().finally(() => {
      ensuring = null;
    });
  }
  await ensuring;
}

export async function getSite() {
  await ensureSiteContent();
  const [company, items] = await Promise.all([
    prisma.siteSetting.findUniqueOrThrow({ where: { id: "main" } }),
    prisma.contentItem.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  const of = (kind: string): NavLink[] =>
    items.filter((item) => item.kind === kind).map((item) => ({ href: item.href || "/", label: item.title }));

  return {
    company,
    headerNav: of("nav-header"),
    footerQuick: of("nav-footer-quick"),
    footerService: of("nav-footer-service"),
    highlights: items.filter((item) => item.kind === "highlight"),
    why: items.filter((item) => item.kind === "why"),
    services: items.filter((item) => item.kind === "service"),
    faqs: items.filter((item) => item.kind === "faq"),
  };
}

export async function getPage(slug: string) {
  await ensureSiteContent();
  return prisma.pageContent.findUnique({ where: { slug } });
}

export function splitParagraphs(body: string) {
  return body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}
