import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Get user by phone
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const phone = searchParams.get('phone')

        if (!phone) {
            return NextResponse.json({ error: 'Phone number is required' }, { status: 400 })
        }

        const user = await prisma.user.findUnique({
            where: { phone },
            include: {
                wallet: {
                    include: {
                        transactions: {
                            orderBy: { createdAt: 'desc' },
                            take: 50,
                        },
                    },
                },
            },
        })

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        return NextResponse.json(user)
    } catch (error) {
        console.error('Error fetching user:', error)
        return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 })
    }
}

// POST - Create or get user by phone
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { phone, email, name } = body

        if (!phone) {
            return NextResponse.json({ error: 'Phone number is required' }, { status: 400 })
        }

        // Check if user exists
        let user = await prisma.user.findUnique({
            where: { phone },
            include: {
                wallet: {
                    include: {
                        transactions: {
                            orderBy: { createdAt: 'desc' },
                            take: 50,
                        },
                    },
                },
            },
        })

        if (user) {
            return NextResponse.json(user)
        }

        // Create new user with wallet
        user = await prisma.user.create({
            data: {
                phone,
                email,
                name,
                wallet: {
                    create: {
                        balance: 0,
                    },
                },
            },
            include: {
                wallet: {
                    include: {
                        transactions: true,
                    },
                },
            },
        })

        return NextResponse.json(user)
    } catch (error) {
        console.error('Error creating/fetching user:', error)
        return NextResponse.json({ error: 'Failed to process request' }, { status: 500 })
    }
}
