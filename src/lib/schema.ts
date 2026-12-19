// Structured data (schema.org JSON-LD) that tells search engines who Saron Paz is and what each project is.
// Invisible on the page.
import site from '../data/site.json';
const SITE = 'https://saronpaz.com';
// The floating titles on the home page, e.g. ChangeAgent -> Change Agent.
const titles = site.heroTitles.map((t: string) => t.replace(/([a-z])([A-Z])/g, '$1 $2'));
export const personId = `${SITE}/#person`;

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: 'Saron Paz',
  alternateName: 'שראון פז',
  url: `${SITE}/`,
  image: `${SITE}/images/home/hero-14.webp`,
  sameAs: [
    'https://www.linkedin.com/in/saron-paz-1246b012/',
    'https://www.facebook.com/saron.paz',
    'https://www.instagram.com/hillel_and_saron/',
  ],
  jobTitle: titles,
  // ForReal is a collective Saron is part of, not an employer.
  memberOf: { '@type': 'Organization', name: 'ForReal', url: 'https://forreal.team/' },
};

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Saron Paz', publisher: { '@id': personId } },
    { '@type': 'ProfilePage', url: `${SITE}/`, mainEntity: { '@id': personId }, isPartOf: { '@id': `${SITE}/#website` } },
  ],
};

export function workSchema(o: { title: string; description: string; url: string; image?: string; year?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: o.title,
    description: o.description.replace(/<[^>]+>/g, '').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_>#]/g, '').replace(/\s+/g, ' ').trim(),
    url: o.url,
    ...(o.image ? { image: o.image } : {}),
    ...(/^\d{4}$/.test(o.year ?? '') ? { dateCreated: o.year } : {}),
    creator: person,
  };
}
