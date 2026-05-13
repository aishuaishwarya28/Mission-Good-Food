"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Page {
  id: string;
  title: string;
  content: string;
}

export default function SlugPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<Page | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    const pageSlug = Array.isArray(slug) ? slug[0] : slug;

   

    const fetchPage = async () => {
      try {
        const res = await fetch(
          `/api/admin/pages/${pageSlug}`
        );
        if (!res.ok) throw new Error("Page not found");

        const data = await res.json();

       
        setPage(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!page) return <p className="p-6">Page not found</p>;

  return (
    <div className='bg-white'>
      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">{page.title}</h1>
        <div
          className="prose prose-lg"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </div>
  );
}



