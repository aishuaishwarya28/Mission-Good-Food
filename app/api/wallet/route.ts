import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Get wallet by userId or create if doesn't exist
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const userId = searchParams.get('userId')

        if (!userId) {
            return NextResponse.json({ error: 'userId is required' }, { status: 400 })
        }

        let wallet = await prisma.wallet.findUnique({
            where: { userId: parseInt(userId) },
            include: {
                transactions: {
                    orderBy: { createdAt: 'desc' },
                    take: 50, // Limit to last 50 transactions
                },
            },
        })

        if (!wallet) {
            // Create wallet if it doesn't exist
            wallet = await prisma.wallet.create({
                data: {
                    userId: parseInt(userId),
                    balance: 0,
                },
                include: {
                    transactions: true,
                },
            })
        }

        return NextResponse.json(wallet)
    } catch (error) {
        console.error('Error fetching wallet:', error)
        return NextResponse.json({ error: 'Failed to fetch wallet' }, { status: 500 })
    }
}

// POST - Create or update wallet
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { userId } = body

        if (!userId) {
            return NextResponse.json({ error: 'userId is required' }, { status: 400 })
        }

        // Check if wallet exists
        const existingWallet = await prisma.wallet.findUnique({
            where: { userId: parseInt(userId) },
        })

        if (existingWallet) {
            return NextResponse.json(existingWallet)
        }

        // Create new wallet
        const wallet = await prisma.wallet.create({
            data: {
                userId: parseInt(userId),
                balance: 0,
            },
            include: {
                transactions: true,
            },
        })

        return NextResponse.json(wallet)
    } catch (error) {
        console.error('Error creating wallet:', error)
        return NextResponse.json({ error: 'Failed to create wallet' }, { status: 500 })
    }
}
