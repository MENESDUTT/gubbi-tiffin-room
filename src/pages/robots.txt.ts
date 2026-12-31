import type { APIRoute } from 'astro';

/** Lets every search engine and AI crawler in, and points them to the sitemap. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', site)}
`);
