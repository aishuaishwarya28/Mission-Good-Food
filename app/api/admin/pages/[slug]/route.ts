import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    const page = await prisma.page.findUnique({
      where: { slug }
    })

    if (!page) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 })
    }

    return NextResponse.json(page)
  } catch (error) {
    console.error('Error fetching page:', error)
    return NextResponse.json({ error: 'Failed to fetch page' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    const body = await request.json()
    const { title, newSlug, content, status = 'draft' } = body

    if (!title || !newSlug) {
      return NextResponse.json({ error: 'Title and slug are required' }, { status: 400 })
    }

    // Get the current page to check ownership
    const currentPage = await prisma.page.findUnique({
      where: { slug }
    })

    if (!currentPage) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 })
    }

    // Check if slug already exists for another page
    const existingPage = await prisma.page.findFirst({
      where: {
        slug: newSlug,
        id: { not: currentPage.id }
      }
    })

    if (existingPage) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 400 })
    }

    const updatedPage = await prisma.page.update({
      where: { slug },
      data: {
        title,
        slug: newSlug,
        content: content || '',
        status,
        publishedAt: status === 'published' ? new Date() : null,
        updatedAt: new Date()
      }
    })

    return NextResponse.json(updatedPage)
  } catch (error) {
    console.error('Error updating page:', error)
    return NextResponse.json({ error: 'Failed to update page' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params

    await prisma.page.delete({
      where: { slug }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting page:', error)
    return NextResponse.json({ error: 'Failed to delete page' }, { status: 500 })
  }
}
