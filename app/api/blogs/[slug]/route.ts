

// app/api/blogs/[slug]/route.ts
// import { NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma'; // ← make sure this path is correct!

import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// export async function GET(
//   request: Request,
//   { params }: { params: { slug: string } }
// ) {
//   try {
//     const slug = params.slug;

//     const blog = await prisma.blogs.findUnique({
//       where: { 
//         slug: slug 
//       },
//       select: {
//         id: true,
//         slug: true,
//         title: true,
//         description: true,
//         images: true,
//         author: true,
//         createdAt: true,
//         isActive: true,
//         // add other fields you need (metaTitle, metaDescription, etc.)
//       }
//     });

//     if (!blog) {
//       return NextResponse.json(
//         { error: 'Blog post not found' },
//         { status: 404 }
//       );
//     }

//     // Optional: Only return if active
//     if (!blog.isActive) {
//       return NextResponse.json(
//         { error: 'Blog post is not available' },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json(blog);

//   } catch (error) {
//     console.error('Error fetching single blog:', error);
//     return NextResponse.json(
//       { error: 'Failed to fetch blog post' },
//       { status: 500 }
//     );
//   }
// }

// app/api/blogs/[slug]/route.ts

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug;

    const blog = await prisma.blogs.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        title: true,
        metaTitle: true,
        metaDescription: true,
        description: true,
        images: true,
        author: true,
        createdAt: true,
        isActive: true,
      }
    });

    if (!blog) {
      return NextResponse.json(
        { error: "Blog post not found", slugRequested: slug },
        { status: 404 }
      );
    }

    if (!blog.isActive) {
      return NextResponse.json(
        { error: "Blog post is not active" },
        { status: 404 }
      );
    }

    return NextResponse.json(blog);

  } catch (error: any) {
    console.error("Single blog route error:", error);

    // ← This is the key change - show real error to browser
    return NextResponse.json(
      {
        error: "Failed to fetch blog post",
        message: error.message,
        code: error.code,               // useful for Prisma errors
        stack: error.stack?.substring(0, 300)  // first part of stack
      },
      { status: 500 }
    );
  }
}