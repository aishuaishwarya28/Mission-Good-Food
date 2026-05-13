import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function GET(request, { params }) {
  try {
    const { userId } = params || {}
    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 })
    }

    const numericId = Number(userId)
    if (Number.isNaN(numericId)) {
      return NextResponse.json({ error: 'userId must be a number' }, { status: 400 })
    }

    const orders = await prisma.order.findMany({
      where: { userId: numericId },
      select: {
        id: true,
        userId: true,
        orderDetails: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    const result = orders.map((o) => ({ id: o.id, userId: o.userId, orderDetails: o.orderDetails, createdAt: o.createdAt }))

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error fetching orders for user:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}
