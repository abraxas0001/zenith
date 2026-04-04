import type { Property } from "@/data/siteContent";

export function resolveDriveFolderUrl(property: Property): string | undefined {
  const fromContent = property.mediaUrl?.trim();
  if (fromContent) return fromContent;
  if (property.id === "buchenalli") {
    const v = process.env.NEXT_PUBLIC_DRIVE_BUCHENALLI?.trim();
    return v || undefined;
  }
  if (property.id === "hallikhed") {
    const v = process.env.NEXT_PUBLIC_DRIVE_HALLIKHED?.trim();
    return v || undefined;
  }
  return undefined;
}

/** Deduped stills + clip paths for the property “Site media” grid (images first, then videos). */
export function buildPropertySiteMedia(property: Property) {
  const seen = new Set<string>();
  const photos: string[] = [];
  for (const src of [property.heroImage, ...property.gallery]) {
    if (seen.has(src)) continue;
    seen.add(src);
    photos.push(src);
  }

  const clips = property.clips ?? [];
  const items = [...photos, ...clips];

  const photoFallbacks = photos.map((src) => {
    if (src === property.heroImage) return property.shareImage;
    const gi = property.gallery.indexOf(src);
    if (gi >= 0) return property.galleryFallbacks?.[gi] ?? property.shareImage;
    return property.shareImage;
  });

  const imageFallbacks: (string | undefined)[] = [
    ...photoFallbacks,
    ...clips.map(() => undefined),
  ];

  const videoPosters: (string | undefined)[] = [
    ...photos.map(() => undefined),
    ...clips.map(() => property.shareImage),
  ];

  return { items, imageFallbacks, videoPosters };
}
