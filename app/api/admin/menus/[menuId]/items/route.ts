import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { menuId: string } }
) {
  try {
    const { menuId } = params
    const body = await request.json()
    const { label, type, url, pageId } = body

    if (!label || !type) {
      return NextResponse.json({ error: 'Label and type are required' }, { status: 400 })
    }

    // Check if menu exists
    const menu = await prisma.menu.findUnique({
      where: { id: menuId }
    })

    if (!menu) {
      return NextResponse.json({ error: 'Menu not found' }, { status: 404 })
    }

    // Get the highest order number for this menu
    const lastItem = await prisma.menuItem.findFirst({
      where: { menuId },
      orderBy: { order: 'desc' }
    })

    const newOrder = lastItem ? lastItem.order + 1 : 0

    const newItem = await prisma.menuItem.create({
      data: {
        label,
        type,
        url: type === 'page' ? url : url, // URL is required for both types
        order: newOrder,
        menuId,
        pageId: type === 'page' ? pageId : null
      },
      include: {
        page: true
      }
    })

    // Return the updated menu with all items
    const updatedMenu = await prisma.menu.findUnique({
      where: { id: menuId },
      include: {
        items: {
          include: {
            page: true
          },
          orderBy: { order: 'asc' }
        }
      }
    })

    return NextResponse.json(updatedMenu, { status: 201 })
  } catch (error) {
    console.error('Error creating menu item:', error)
    return NextResponse.json({ error: 'Failed to create menu item' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { menuId: string } }
) {
  try {
    const { menuId } = params
    const url = new URL(request.url)
    const itemId = url.searchParams.get('itemId')

    if (!itemId) {
      return NextResponse.json({ error: 'Item ID is required' }, { status: 400 })
    }

    await prisma.menuItem.delete({
      where: { id: itemId }
    })

    // Return the updated menu with all items
    const updatedMenu = await prisma.menu.findUnique({
      where: { id: menuId },
      include: {
        items: {
          include: {
            page: true
          },
          orderBy: { order: 'asc' }
        }
      }
    })

    return NextResponse.json(updatedMenu)
  } catch (error) {
    console.error('Error deleting menu item:', error)
    return NextResponse.json({ error: 'Failed to delete menu item' }, { status: 500 })
  }
}
