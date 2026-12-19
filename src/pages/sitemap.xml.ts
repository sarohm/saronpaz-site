// sitemap.xml for search engines: the home page, the contact page, every project and every page.
import { getCollection } from 'astro:content';

export async function GET({ site }: { site: URL }) {
  const projects = await getCollection('projects', (p) => !p.data.hidden);
  const pages = await getCollection('pages');
  const paths = ['/', '/about/', '/contact-creative/', ...projects.map((p) => `/portfolio/${p.id}/`), ...pages.map((p) => `/${p.id}/`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
