'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';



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
}

// Rich Text Editor Component with React Quill
const RichTextEditor = ({ value, onChange }: { value: string; onChange: (content: string) => void }) => {
    const [editorValue, setEditorValue] = useState(value || "");
    const quillRef = useRef<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [loading, setLoading] = useState(false);

    const imageHandler = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        setLoading(true);
        const file = e.target.files[0];
        const formData = new FormData();
        formData.set("image", file, file.name);

        try {
            const response = await axios.post(
                "https://sapp.mycw.in/image-manager/uploadImage",
                formData,
                {
                    headers: {
                        Accept: "*/*",
                        "Content-Type": "multipart/form-data",
                        APIKey: "AUa4koVlpsgR7PZwPVhRdTfUvYsWcjkg",
                    },
                }
            );

            if (response?.data) {
                const editor = quillRef.current?.getEditor();
                const range = editor.getSelection(true);
                editor.insertEmbed(range.index, "image", response.data);
            }
        } catch (error) {
            console.error("Image upload failed:", error);
        } finally {
            setLoading(false);
            e.target.value = "";
        }
    };

    const modules = {
        toolbar: {
            container: [
                [{ font: [] }, { size: [] }],
                ["bold", "italic", "underline", "strike", "blockquote"],
                [{ list: "ordered" }, { list: "bullet" }],
                [{ align: [] }],
                ["code-block"],
                ["link", "image", "video"],
                ["clean"],
            ],
            handlers: {
                image: imageHandler,
            },
        },
    };

    useEffect(() => {
        setEditorValue(value || "");
    }, [value]);

    const handleChange = (content: string) => {
        setEditorValue(content);
        onChange(content);
    };

    return (
        <div>
            <ReactQuill
                ref={quillRef}
                theme="snow"
                value={editorValue}
                onChange={handleChange}
                modules={modules}
                placeholder="Start typing here..."
            />

            <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept="image/*"
                onChange={handleFileChange}
            />

            {loading && <p className="text-sm text-gray-500 mt-2">Uploading image...</p>}
        </div>
    );
};

const BlogForm: React.FC = () => {
    const router = useRouter();
    const params = useParams();
    const slug = params?.slug as string;
    const [loading, setLoading] = useState(false);
    const isEditMode = !!slug && slug !== 'new';
    const [fetchingBlog, setFetchingBlog] = useState(isEditMode);
    const [error, setError] = useState<string | null>(null);
    const [blogId, setBlogId] = useState<string>('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        slug: '',
        metaTitle: '',
        metaDescription: '',
        images: '',
        authorName: '',
        isActive: true,
    });



    useEffect(() => {
        if (slug && slug !== 'new') {
            fetchBlog();
        } else {
            setFetchingBlog(false);
        }
    }, [slug]);

    const fetchBlog = async () => {
        try {
            setFetchingBlog(true);
            const res = await fetch(`/api/blogs/${slug}`);
            if (!res.ok) throw new Error('Blog not found');
            const blog: Blog = await res.json();

            setBlogId(blog.id);
            setFormData({
                title: blog.title,
                description: blog.description || '',
                slug: blog.slug,
                metaTitle: blog.metaTitle,
                metaDescription: blog.metaDescription,
                images: blog.images || '',
                authorName: getAuthorName(blog.author),
                isActive: blog.isActive,
            });
        } catch (err: any) {
            setError(err.message);
            console.error(err);
        } finally {
            setFetchingBlog(false);
        }
    };

    const getAuthorName = (authorJson: string): string => {
        if (!authorJson) return '';
        try {
            const parsed = JSON.parse(authorJson);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed[0]?.value || parsed[0] || '';
            }
        } catch {
            return authorJson;
        }
        return '';
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                ...(isEditMode && { id: blogId }),
                ...formData,
                author: formData.authorName.trim() ? JSON.stringify([{ value: formData.authorName.trim() }]) : '[]',
                authorName: undefined,
            };

            const res = await fetch('/api/blogs', {
                method: isEditMode ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error(await res.text());

            // Redirect back to blog list
            router.push('/admin/blog');
        } catch (err) {
            alert(`Error ${isEditMode ? 'updating' : 'creating'} blog`);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        router.push('/admin/blog');
    };

    if (fetchingBlog) {
        return (
            <div className="flex justify-center items-center h-screen text-gray-600">
                Loading blog...
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <p className="text-red-800 font-medium">{error}</p>
                        <button
                            onClick={handleCancel}
                            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                            Back to Blogs
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                {/* Header */}
                <div className="mb-2">
                    <h1 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <ChevronLeft onClick={handleCancel} className="w-6 h-6 cursor-pointer" /> {isEditMode ? 'Edit Blog' : 'Create New Blog'}
                    </h1>
                    <p className="text-gray-600 mt-2">
                        {isEditMode ? 'Update the blog details below' : 'Fill in the details to create a new blog post'}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                required
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Enter blog title"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Slug <span className="text-red-500">*</span>
                            </label>
                            <input
                                required
                                type="text"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="blog-post-slug"
                                disabled={isEditMode}
                            />
                            {isEditMode && (
                                <p className="text-xs text-gray-500 mt-1">Slug cannot be changed after creation</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Meta Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                required
                                type="text"
                                value={formData.metaTitle}
                                onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="SEO title"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Meta Description <span className="text-red-500">*</span>
                            </label>
                            <input
                                required
                                type="text"
                                value={formData.metaDescription}
                                onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="SEO description"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Author Name</label>
                        <input
                            type="text"
                            value={formData.authorName}
                            onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Author name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                        <div>
                            <RichTextEditor
                                value={formData.description || ''}
                                onChange={(text) => setFormData(prev => ({ ...prev, description: text }))}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Image URL(s) <span className="text-gray-500 text-xs">(comma separated)</span>
                        </label>
                        <input
                            type="text"
                            value={formData.images}
                            onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="isActive"
                            checked={formData.isActive}
                            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                            className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                        <label htmlFor="isActive" className="ml-3 text-sm font-medium text-gray-700">
                            Active (visible on website)
                        </label>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 pt-6 border-t">
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Saving...' : (isEditMode ? 'Update Blog' : 'Create Blog')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BlogForm;