
// app/api/blogs/route.js
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; // ← adjust path to your prisma client

// GET - List all blogs (or get one by query param ?id=xxx)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      // Get single blog
      const blog = await prisma.blogs.findUnique({
        where: { id },
      });

      if (!blog) {
        return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
      }

      return NextResponse.json(blog);
    }

    // Get all active blogs (sorted by newest first)
    const blogs = await prisma.blogs.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(blogs);
  } catch (error) {
    console.error('GET /api/blogs error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}

// POST - Create new blog
export async function POST(request) {
  try {
    const body = await request.json();

    // Basic validation
    // if (!body.title || !body.metaTitle || !body.metaDescription) {
    //   return NextResponse.json(
    //     { error: 'title, metaTitle and metaDescription are required' },
    //     { status: 400 }
    //   );
    // }

    const newBlog = await prisma.blogs.create({
      data: {
        title: body.title,
        description: body.description ?? null,
        slug: body.slug,
        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
        images: body.images || '',           // maybe comma separated or JSON?
        author: body.author || '[]',         // JSON string of array
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error('POST /api/blogs error:', error);
    return NextResponse.json(
      { error: 'Failed to create blog' },
      { status: 500 }
    );
  }
}

// PUT - Update blog (expects id in body)
export async function PUT(request) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        { error: 'id is required for update' },
        { status: 400 }
      );
    }

    const updatedBlog = await prisma.blogs.update({
      where: { id: body.id },
      data: {
        title: body.title,
        description: body.description,
        slug: body.slug,
        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
        images: body.images,
        author: body.author,
        isActive: body.isActive,
        // updatedAt is automatic
      },
    });

    return NextResponse.json(updatedBlog);
  } catch (error) {
    console.error('PUT /api/blogs error:', error);

    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to update blog' },
      { status: 500 }
    );
  }
}

// DELETE - Delete blog (by id in query ?id=xxx or in body)
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get('id');

    // Support id in body as fallback
    if (!id) {
      const body = await request.json().catch(() => ({}));
      id = body.id;
    }

    if (!id) {
      return NextResponse.json(
        { error: 'id is required (query param or body)' },
        { status: 400 }
      );
    }

    await prisma.blogs.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Blog deleted' });
  } catch (error) {
    console.error('DELETE /api/blogs error:', error);

    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to delete blog' },
      { status: 500 }
    );
  }
}