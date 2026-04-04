const VIDEO_EXT = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;
const HEIC_EXT = /\.(heic|heif)(\?.*)?$/i;

export function isVideoSrc(src: string): boolean {
  return VIDEO_EXT.test(src);
}

export function isHeicSrc(src: string): boolean {
  return HEIC_EXT.test(src);
}
