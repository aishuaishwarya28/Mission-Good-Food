




import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import "react-quill-new/dist/quill.snow.css";

// Type definition - important for Next.js 15+
type Props = {
  params: Promise<{ slug: string }>;   // ← params is now Promise
};


// === Dynamic Metadata for SEO ===
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = params;

  const blog = await getBlog(slug);



  if (!blog) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: true },
    };
  }

  //const title = `${blog.metaTitle?? blog.name } - Buy Fresh ${product.category || "Product"} Online`;
  //console.log('title========>', title)
  //const description = product.metaDescription || `Buy ${product.name} online. Premium quality, fast delivery.`;
  //const imageUrl = product.images?.[0]?.imageurl || product.image_url || "/og-placeholder.jpg";

  //const canonicalUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://yoursite.com"}/products/${category}/${productId}`;

  //   return {
  //     title,
  //     description,
  //     keywords: `${product.metaKeywords}, buy online, fresh ${product.category}, premium quality`,
  //     authors: [{ name: "Your Store" }],
  //     openGraph: {
  //       title,
  //       description,
  //       url: canonicalUrl,
  //       siteName: "Your Fresh Store",
  //       images: [
  //         {
  //           url: imageUrl,
  //           width: 1200,
  //           height: 630,
  //           alt: product.name,
  //         },
  //       ],
  //       locale: "en_IN",
  //       type: "website",
  //     },
  //     twitter: {
  //       card: "summary_large_image",
  //       title,
  //       description,
  //       images: [imageUrl],
  //     },
  //     robots: {
  //       index: product.stock === 0 ? false : true,
  //       follow: true,
  //       googleBot: {
  //         index: product.stock === 0 ? false : true,
  //         follow: true,
  //       },
  //     },
  //     alternates: {
  //       canonical: canonicalUrl,
  //     },
  //   };

  const title = `${blog.metaTitle ?? blog.title} `;

  const description = blog.metaDescription;
  return {
    title,
    description
  }
}

interface Blog {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  metaTitle: string;
  metaDescription?: string | null;
  images?: string;
  author: string;
  createdAt: string;
  isActive: boolean;
}




async function getBlog(slug: string): Promise<Blog | null> {
  try {
    // Use full URL in dev (safest + avoids parse errors)
    const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/blogs/${slug}`, {
      cache: 'no-store', // good for dev - remove or use revalidate in prod
    });

    if (!res.ok) return null;

    return res.json();
  } catch (error) {
    console.error('Failed to fetch blog:', error);
    return null;
  }
}

export default async function BlogDetailPage({ params }: Props) {
  // Await params - this fixes the "params should be awaited" error
  const { slug } = await params;

  const blog = await getBlog(slug);


  if (!blog || !blog.isActive) {
    notFound();
  }

  const getFirstImage = (images?: string) => {
    if (!images) return '/placeholder-blog.jpg';
    return images.split(',')[0].trim();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const authorName = (() => {
    try {
      const parsed = JSON.parse(blog.author);
      return Array.isArray(parsed) && parsed[0]?.value ? parsed[0].value : 'Anonymous';
    } catch {
      return 'Anonymous';
    }
  })();

  return (
    <main className="min-h-screen bg-gray-50">
      <article className="max-w-4xl mx-auto px-4 py-3 md:py-4">
        {/* Back link */}
        <a
          href="/blog"
          className="inline-flex items-center text-gray-600 mb-8 text-md font-normal"
        >
          ← Back to Blog
        </a>

        {/* Image */}
        {/* {blog.images && (
          <div className="mb-10 rounded-xl overflow-hidden shadow-xl">
            <img
              src={getFirstImage(blog.images)}
              alt={blog.title}
              className="w-full h-64 md:h-96 object-cover"
              onError={(e) => (e.target as HTMLImageElement).src = '/placeholder-blog.jpg'}
            />
          </div>
        )} */}

        {/* Title */}
        <h1 className="text-xl md:text-2xl lg:text-5xl font-bold text-gray-900 mb-4">
          {blog.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-4 text-gray-600 mb-10">
          <span className="font-medium">{authorName}</span>
          <span>•</span>
          <time>{formatDate(blog.createdAt)}</time>
        </div>

        {/* Content */}
        {blog.description ? (
          <div
            className="ql-editor max-w-none"
            dangerouslySetInnerHTML={{ __html: blog.description }}
          />
        ) : (
          <p className="text-gray-600 italic">No content available...</p>
        )}
      </article>
    </main>
  );
}


