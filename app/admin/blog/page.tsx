'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Blog {
  id: string;
  title: string;
  description?: string | null;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  images: string;
  author: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const BlogAdmin = () => {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/blogs');
      if (!res.ok) throw new Error('Failed to fetch blogs');
      const data = await res.json();
      setBlogs(data);
    } catch (err: any) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getAuthorName = (authorJson: string): string => {
    if (!authorJson) return 'Anonymous';
    try {
      const parsed = JSON.parse(authorJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed[0]?.value || parsed[0] || 'Anonymous';
      }
    } catch {
      return authorJson;
    }
    return 'Anonymous';
  };

  const getFirstImage = (images: string): string => {
    if (!images) return '';
    return images.split(',')[0].trim();
  };

  const handleDelete = async () => {
    if (!selectedBlog) return;
    try {
      const res = await fetch(`/api/blogs?id=${selectedBlog.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      setShowDeleteConfirm(false);
      setSelectedBlog(null);
      fetchBlogs();
    } catch (err) {
      alert('Error deleting blog');
      console.error(err);
    }
  };

  const openEdit = (blog: Blog) => {
    router.push(`/admin/blog/${blog.slug}`);
  };

  const openNew = () => {
    router.push('/admin/blog/new');
  };

  const openDelete = (blog: Blog) => {
    setSelectedBlog(blog);
    setShowDeleteConfirm(true);
  };

  const getPlainText = (html: string | null | undefined = ''): string => {
    const safeHtml = html ?? '';
    const doc = new DOMParser().parseFromString(safeHtml, 'text/html');
    return doc.body.textContent?.trim() || '';
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.metaTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.metaDescription || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      getAuthorName(b.author).toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="flex justify-center items-center h-screen text-gray-600">Loading blogs...</div>;
  if (error) return <div className="text-red-600 text-center p-10 font-medium">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Blog Management</h1>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search by title, description, meta or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-80"
            />
            <button
              onClick={openNew}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
            >
              + New Blog
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">ID</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell">Description</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">Meta Title</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden xl:table-cell">Meta Description</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">Slug</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">Image</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Author</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">Status</th>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredBlogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">
                      {blog.id.substring(0, 8)}...
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-gray-900 max-w-xs truncate">
                      {blog.title}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 hidden lg:table-cell max-w-md truncate">
                      {getPlainText(blog.description) + (getPlainText(blog.description).length > 160 ? '...' : '') || '—'}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 hidden md:table-cell max-w-xs truncate">
                      {blog.metaTitle}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 hidden xl:table-cell max-w-md truncate">
                      {blog.metaDescription || '—'}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 hidden xl:table-cell max-w-md truncate">
                      {blog.slug || '—'}
                    </td>
                    <td className="px-4 py-4">
                      {getFirstImage(blog.images) ? (
                        <img
                          src={getFirstImage(blog.images)}
                          alt="Blog preview"
                          className="h-12 w-16 object-cover rounded-md border border-gray-200 shadow-sm"
                          onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
                        />
                      ) : (
                        <span className="text-gray-400 text-xs">No image</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700">
                      {getAuthorName(blog.author)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-full ${blog.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                          }`}
                      >
                        {blog.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => openEdit(blog)}
                        className="text-indigo-600 hover:text-indigo-900 mr-3 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => openDelete(blog)}
                        className="text-red-600 hover:text-red-800 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation */}
        {showDeleteConfirm && selectedBlog && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Confirm Delete</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to permanently delete
                <br />
                <strong className="text-gray-900">"{selectedBlog.title}"</strong>?
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-6 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogAdmin;