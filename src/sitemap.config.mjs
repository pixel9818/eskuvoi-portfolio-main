import { defineSitemapConfig } from 'astro-sitemap';

export default defineSitemapConfig({
  site: 'https://eskuvoiszimfoniak.hu',
  // Itt listázod az URL-eket, amiket **nem** akarsz sitemapbe
  exclude: [
    '/hu/legal',      // jogi oldal
    '/en/legal',      // jogi oldal
  ],
});
