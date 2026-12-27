export const photoWidths = [480, 768, 1200, 1680, 2160] as const;

export function photoPath(source: string, width: number) {
  return source.replace(/^\/images\//, "/responsive/").replace(/\.[^.]+$/, "-" + width + ".webp");
}
