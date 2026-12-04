// src/features/projects/project-detail/get-project-detail.ts

import { getCollection, type CollectionEntry } from "astro:content";

export type ProjectLang = "pt" | "en";
type Project = CollectionEntry<"projects">;

function dateValue(value?: string): number {
  if (!value) return 0;
  const [day, month, year] = value.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

export async function getProjectDetail(entry: Project, lang: ProjectLang) {
  const { data } = entry;

  const title = lang === "en" ? data.presentation.title : data.title;
  const presentation = lang === "en" ? data.presentation : data.apresentacao;

  const caseStudy = data.caseStudy[lang];
  const highlight = data.highlight?.[lang];

  const gallery = data.gallery;
  const desktopThumb = data.thumb.desktop?.trim();
  const fallbackCover = gallery[0];

  const coverSrc = desktopThumb || fallbackCover?.src;
  const coverAlt = desktopThumb
    ? title
    : fallbackCover?.alt || fallbackCover?.title || title;

  const mobileSrc = data.thumb.mobile?.trim() || undefined;

  // Só remove a primeira imagem da galeria se ela precisou ser usada como fallback da capa
  const images =
    !desktopThumb && fallbackCover?.src ? gallery.slice(1) : gallery;

  const canVisit = data.status === "live" || data.status === "migrating";
  const base = lang === "en" ? "/en/projects/" : "/projetos/";

  // Busca autossuficiente dos projetos detalhados publicados para definir o próximo
  const publishedEntries = await getCollection(
    "projects",
    ({ data: item }) => item.published && item.kind === "detailed",
  );

  const collator = new Intl.Collator(lang === "en" ? "en" : "pt-BR", {
    sensitivity: "base",
    numeric: true,
  });

  publishedEntries.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      dateValue(b.data.launchDate ?? b.data.startDate) -
        dateValue(a.data.launchDate ?? a.data.startDate) ||
      collator.compare(a.data.title, b.data.title) ||
      a.id.localeCompare(b.id),
  );

  const currentIndex = publishedEntries.findIndex(
    (item) => item.id === entry.id,
  );

  const nextEntry =
    publishedEntries.length > 1 && currentIndex >= 0
      ? publishedEntries[(currentIndex + 1) % publishedEntries.length]
      : undefined;

  const next = nextEntry
    ? {
        title:
          lang === "en"
            ? nextEntry.data.presentation.title
            : nextEntry.data.title,
        href: `${base}${nextEntry.id}/`,
      }
    : undefined;

  const date = data.launchDate;
  const isoDate = date ? date.split("-").reverse().join("-") : undefined;

  return {
    id: entry.id,
    title,
    presentation,
    caseStudy,
    highlight,
    category: data.category,
    status: data.status,
    client: data.client,
    stack: data.stack,
    launchDate: date?.replaceAll("-", "/"),
    isoDate,
    coverSrc,
    coverAlt,
    mobileSrc,
    images,
    liveUrl: canVisit ? data.links.liveUrl : undefined,
    repoUrl: data.links.repoUrl,
    video: data.video,
    next,
  };
}
