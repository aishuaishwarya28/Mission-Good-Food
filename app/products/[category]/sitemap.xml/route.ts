
// app/sitemap.xml/route.ts

import { NextResponse } from "next/server";
import { getRandomProductsData } from "../../../utils/products/randomProducts";

const DOMAIN = process.env.NEXT_PUBLIC_SITE_URL || "https://www.missiongoodfood.com";

const escapeXml = (text: string) =>
  text.replace(/[<>&'"]/g, (c) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;"
  }[c] || c));

export async function GET(request: Request) {
  const { pathname } = new URL(request.url);

  let products: any[] = [];
  try {
    const data = await getRandomProductsData();
    products = data?.hits?.map((hit: any) => hit.document) || [];
  } catch (error) {
    console.error("Sitemap error:", error);
  }

  const createSlug = (name: string) =>
    name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/(^-|-$)/g, "");

  const generateEntry = (p: any) => {
    const isFlour = p.parent_category === "Flour";
    const isChapati = p.product_category_name === "Chapati";
    const category = isFlour ? "flours" : isChapati ? "chapati" : "misc";
    const slug = createSlug(p.name || "product");
    const url = `${DOMAIN}/products/${category}/${slug}`;
    const img = p.image_url || p.imageUrl;

    return `
    <url>
      <loc>${url}</loc>
      <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.8</priority>
      ${img ? `
      <image:image>
        <image:loc>${img}</image:loc>
        <image:title>${escapeXml(p.name)}</image:title>
        <image:caption>${escapeXml(p.description || p.name)}</image:caption>
      </image:image>` : ""}
    </url>`;
  };

  // 1. Main sitemap
  if (pathname === "/sitemap.xml") {
    const staticUrls = `
      <url><loc>${DOMAIN}</loc><priority>1.0</priority></url>
      <url><loc>${DOMAIN}/products/flours</loc><priority>0.9</priority></url>
      <url><loc>${DOMAIN}/products/chapati</loc><priority>0.9</priority></url>`;

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${staticUrls}
  ${products.map(generateEntry).join("")}
</urlset>`;

    return new NextResponse(xml, { headers: { "Content-Type": "application/xml" } });
  }

  // 2. Flours category sitemap
  if (pathname === "/products/flours/sitemap.xml") {
    const flours = products.filter(p => p.parent_category === "Flour");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${flours.map(generateEntry).join("")}
</urlset>`;
    return new NextResponse(xml, { headers: { "Content-Type": "application/xml" } });
  }

  // 3. Chapati category sitemap
  if (pathname === "/products/chapati/sitemap.xml") {
    const chapatis = products.filter(p => p.product_category_name === "Chapati");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${chapatis.map(generateEntry).join("")}
</urlset>`;
    return new NextResponse(xml, { headers: { "Content-Type": "application/xml" } });
  }

  return new NextResponse("Not Found", { status: 404 });
}

export const dynamic = "force-dynamic";