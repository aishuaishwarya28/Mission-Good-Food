


import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

// POST: Create a new subscriber
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, plan, status, startDate, endDate, actions } = body

    // Validation
    if (!plan || typeof plan !== 'object') {
      return NextResponse.json(
        { error: 'Valid plan (JSON object) is required' },
        { status: 400 }
      )
    }

    const validStatuses = ['ACTIVE', 'PAUSED', 'CANCELLED', 'EXPIRED']
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Status must be one of: ${validStatuses.join(', ')}` },
        { status: 400 }
      )
    }

    if (actions && !validStatuses.includes(actions)) {
      return NextResponse.json(
        { error: `Actions must be one of: ${validStatuses.join(', ')}` },
        { status: 400 }
      )
    }

    const subscriber = await prisma.subscribers.create({
      data: {
        name: name || null,
        plan,
        status: status || null,
        startDate: startDate ? new Date(startDate) : new Date(),
        endDate: endDate ? new Date(endDate) : null,
        actions: actions || 'ACTIVE',
      },
    })

   

    return NextResponse.json(
      {
        message: 'Subscriber created successfully',
        data: {
          id: subscriber.id,
          name: subscriber.name,
          plan: subscriber.plan,
          status: subscriber.status,
          startDate: subscriber.startDate,
          endDate: subscriber.endDate,
          actions: subscriber.actions,
        },
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error creating subscriber:', error)
    return NextResponse.json(
      { error: 'Failed to create subscriber', details: error.message },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

// GET: Fetch all subscribers
export async function GET() {
  try {
    const subscribers = await prisma.subscribers.findMany({
      orderBy: { startDate: 'desc' }, // newest first
      select: {
        id: true,
        name: true,
        plan: true,
        status: true,
        startDate: true,
        endDate: true,
        actions: true,
      },
    })

  

    return NextResponse.json(
      {
        message: 'Subscribers fetched successfully',
        data: subscribers,
        count: subscribers.length,
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error fetching subscribers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch subscribers', details: error.message },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}



