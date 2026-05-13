
// // next-sitemap.config.js
// /** @type {import('next-sitemap').IConfig} */
// module.exports = {
//   siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.missiongoodfood.com',
//   generateRobotsTxt: true,
//   sitemapSize: 7000, // Max URLs per sitemap file

//   // Add dynamic paths (e.g. blog posts)
//   additionalPaths: async (config) => {
//     const response = await fetch(`${process.env.API_URL}/api/posts`);
//     const posts = await response.json();

//     return posts.map((post) => ({
//       loc: `/blog/${post.slug}`,
//       lastmod: post.updatedAt,
//       changefreq: 'weekly',
//       priority: 0.7,
//       images: post.featuredImage
//         ? [{ loc: post.featuredImage, title: post.title }]
//         : undefined,
//     }));
//   },

//   // Localization (optional)
//   alternateRefs: async () => [
//     {
//       href: 'https://example.com/es',
//       hreflang: 'es',
//     },
//     {
//       href: 'https://example.com/fr',
//       hreflang: 'fr',
//     },
//   ],
// };



// next-sitemap.config.js
/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.missiongoodfood.com',
  generateRobotsTxt: true,          // creates public/robots.txt
  generateIndexSitemap: false,      // set true if you need a sitemap index
  sitemapSize: 7000,                // split large sites automatically
  exclude: ['/secret', '/admin/*', '/api/*'],

  // OPTIONAL: add dynamic routes (blog, products, etc.)
  // Uncomment & adapt to your Prisma models
  /*
  additionalPaths: async (config) => {
    const { prisma } = require('./prisma/client'); // adjust path
    const posts = await prisma.post.findMany({
      select: { slug: true, updatedAt: true },
    });

    return posts.map((p) => ({
      loc: `/blog/${p.slug}`,
      lastmod: p.updatedAt.toISOString(),
      changefreq: 'weekly',
      priority: 0.7,
    }));
  },
  */
};