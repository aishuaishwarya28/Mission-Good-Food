
// components/BlogList.tsx  or  app/blogs/page.tsx  (depending on your structure)

// app/blogs/page.tsx  or  components/BlogList.tsx

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Blog {
  slug: any;
  id: string;
  title: string;
  description?: string | null;
  images?: string;
  author: string;
  createdAt: string;
  isActive: boolean;
}

const BlogList = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('/api/blogs');
        if (!res.ok) throw new Error('Failed to load blogs');
        const data = await res.json();
        setBlogs(data.filter((b: Blog) => b.isActive));
      } catch (err: any) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const getAuthorName = (authorJson: string): string => {
    if (!authorJson) return 'Anonymous';
    try {
      const parsed = JSON.parse(authorJson);
      return Array.isArray(parsed) && parsed[0]?.value ? parsed[0].value : authorJson;
    } catch {
      return authorJson;
    }
  };

    const getPlainText = (html: string = '') => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

  const getFirstImage = (images?: string): string => {
    if (!images) return '/placeholder-blog.jpg';
    return images.split(',')[0].trim();
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-600">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner - Short height like reference */}
      <div
        className="relative h-64 md:h-80 lg:h-96 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://media.istockphoto.com/id/900241788/photo/indian-bread-chapati-fulka-gehu-roti-with-wheat-grains-in-background-its-a-healthy-fiber-rich.jpg?s=612x612&w=0&k=20&c=UJPruEIrWgmWBAtTMwoOapMewP48C9EDQ0a3ovRrNRI=')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          {/* <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-wider drop-shadow-2xl">
            BLOG
          </h1> */}
        </div>
      </div>

      {/* Main Content */}
    {/* Main Content */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
  <div className="space-y-14">
    {blogs.map((blog) => (
      <div
        key={blog.id}
        className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10"
      >
        {/* Image */}
        <div className="w-full md:w-1/3">
          <img
            src={getFirstImage(blog.images)}
            alt={blog.title}
            className="w-full h-56 sm:h-64 md:h-52 lg:h-52 object-cover rounded-lg shadow-md"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder-blog.jpg';
            }}
          />
        </div>

        {/* Content */}
        <div className="w-full md:w-2/3 text-center md:text-left">
          {/* Title */}
          <h2 className="text-xl sm:text-xl font-semibold text-black mb-2">
            {blog.title}
          </h2>

          {/* Date */}
          <p className="text-sm text-gray-500 mb-4">
            {new Date(blog.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>

          {/* Description */}
       {blog.description && (
  <p
    className="text-gray-600 text-base leading-relaxed mb-6 line-clamp-3"
    dangerouslySetInnerHTML={{ __html: blog.description }}
  />
)}


          {/* Read More */}
          <Link
            href={`/blog/${blog.slug}`}
            className="inline-block bg-green-600 hover:green-700 text-white text-sm font-semibold px-6 py-2.5 rounded-md transition shadow"
          >
            READ MORE
          </Link>
        </div>
      </div>
    ))}
  </div>

  {/* Pagination */}
  {/* <div className="mt-16 text-center text-gray-600">
    <p className="text-base">
      Page 1 of {Math.ceil(blogs.length / 6)} •{' '}
      <span className="text-red-600 hover:underline cursor-pointer">
        Next »
      </span>
    </p>
  </div> */}
</div>

    </div>
  );
};

export default BlogList;
