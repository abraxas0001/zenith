import { isVideoSrc } from "@/lib/media";

export function loadMediaDimensions(src: string): Promise<{ w: number; h: number }> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve({ w: 16, h: 9 });
      return;
    }

    /* Avoid touching video URLs here — it triggers network fetches on every layout pass. */
    if (isVideoSrc(src)) {
      resolve({ w: 16, h: 9 });
      return;
    }

    const abs = src.startsWith("http") ? src : `${window.location.origin}${src}`;
    const img = new Image();
    img.onload = () =>
      resolve({
        w: Math.max(1, img.naturalWidth || 4),
        h: Math.max(1, img.naturalHeight || 3),
      });
    img.onerror = () => resolve({ w: 4, h: 3 });
    img.src = abs;
  });
}
