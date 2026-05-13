



// app/products/[category]/[productId]/page.tsx

import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductClient from "@/components/product-detail";
import { getRandomProductsData } from "../../../utils/products/randomProducts";
import { Product } from "@/lib/types";


// === Data Fetching ===
async function fetchProduct(productId: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || ""}/api/products/${productId}`,
      {
        next: { revalidate: 300 }, // Revalidate every 5 minutes (ISR)
      }
    );

    if (!res.ok) return null;
    const data = await res.json();
    return data[0] || null;
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return null;
  }
}

async function fetchRelatedProducts(
  category: string,
  excludeId: string
): Promise<Product[]> {
  try {
    const productData = await getRandomProductsData();

    const hits = productData?.hits || [];

    return hits
      .map((hit: any) => hit.document)
      .filter(
        (p: Product) => p.category?.toLowerCase() === category.toLowerCase() && p.id !== excludeId
      )
      .slice(0, 8);
  } catch (error) {
    console.error("Failed to fetch related products:", error);
    return [];
  }
}

// === Dynamic Metadata for SEO ===
export async function generateMetadata({
  params,
}: {
  params: { category: string; productId: string };
}): Promise<Metadata> {
  const { productId, category } = params;
  const product = await fetchProduct(productId);


  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: true },
    };
  }

  const title = `${product.metaTitle ?? product.name}`;
  // const title = `${product.metaTitle?? product.name } - Buy Fresh ${product.category || "Product"} Online`;

  const description = product.metaDescription || `Buy ${product.name} online. Premium quality, fast delivery.`;
  const imageUrl = product.images?.[0]?.imageurl || product.image_url || "/og-placeholder.jpg";

  const canonicalUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://yoursite.com"}/products/${category}/${productId}`;

  return {
    title,
    description,
    keywords: `${product.metaKeywords}, buy online, fresh ${product.category}, premium quality`,
    authors: [{ name: "Your Store" }],
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Your Fresh Store",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: product.stock === 0 ? false : true,
      follow: true,
      googleBot: {
        index: product.stock === 0 ? false : true,
        follow: true,
      },
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

// === Structured Data (JSON-LD) ===
function generateProductJsonLd(product: Product, category: string) {
  const imageUrl = product.images?.[0]?.imageurl || product.image_url || "/placeholder.jpg";
  const price = product.sale_price || product.price || 0;
  const inStock = (product.stock || 0) > 0;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: imageUrl,
    description: product.description || `Premium quality ${product.name}`,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: "Your Fresh Brand",
    },
    offers: {
      "@type": "Offer",
      url: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/products/${category}/${product.id}`,
      priceCurrency: "INR",
      price: price.toFixed(2),
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: product.rating
      ? {
        "@type": "AggregateRating",
        ratingValue: product.rating.toFixed(1),
        reviewCount: product.reviews || 1,
      }
      : undefined,
  };
}

// === Main Server Component ===
export default async function ProductPage({
  params,
}: {
  params: { category: string; productId: string };
}) {
  const { category, productId } = params;


  const [product, relatedProducts] = await Promise.all([
    fetchProduct(productId),
    fetchRelatedProducts(category, productId),
  ]);

  if (!product) {
    notFound();
  }

  const jsonLd = generateProductJsonLd(product, category);

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Client Component */}
      <ProductClient
        product={product}
        relatedProducts={relatedProducts}
        currentCategory={category}
      />
    </>
  );
}