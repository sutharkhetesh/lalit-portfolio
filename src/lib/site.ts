export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;
export const siteName = "Lalit Suthar | Interior Design & 3D Visualization";
export function canonical(path: string) {
  return siteUrl ? { canonical: new URL(path, siteUrl).toString() } : undefined;
}
