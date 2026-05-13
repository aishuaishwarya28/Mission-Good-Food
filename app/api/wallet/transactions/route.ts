import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Get wallet transactions
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const userId = searchParams.get('userId')
        const limit = searchParams.get('limit') || '50'

        if (!userId) {
            return NextResponse.json({ error: 'userId is required' }, { status: 400 })
        }

        const wallet = await prisma.wallet.findUnique({
            where: { userId: parseInt(userId) },
            include: {
                transactions: {
                    orderBy: { createdAt: 'desc' },
                    take: parseInt(limit),
                },
            },
        })

        if (!wallet) {
            return NextResponse.json({ error: 'Wallet not found' }, { status: 404 })
        }

        return NextResponse.json(wallet.transactions)
    } catch (error) {
        console.error('Error fetching transactions:', error)
        return NextResponse.json(
            { error: 'Failed to fetch transactions' },
            { status: 500 }
        )
    }
}

// POST - Create a transaction (debit/credit)
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { userId, type, amount, description, referenceId, referenceType } = body

        if (!userId || !type || !amount || !description) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Get wallet
        const wallet = await prisma.wallet.findUnique({
            where: { userId: parseInt(userId) },
        })

        if (!wallet) {
            return NextResponse.json({ error: 'Wallet not found' }, { status: 404 })
        }

        // For debit, check if sufficient balance
        if (type === 'DEBIT' && wallet.balance < parseFloat(amount)) {
            return NextResponse.json(
                { error: 'Insufficient balance' },
                { status: 400 }
            )
        }

        // Create transaction and update balance
        const result = await prisma.$transaction(async (tx) => {
            // Create transaction
            const transaction = await tx.walletTransaction.create({
                data: {
                    walletId: wallet.id,
                    type: type.toUpperCase(),
                    amount: parseFloat(amount),
                    description,
                    referenceId,
                    referenceType: referenceType?.toUpperCase(),
                },
            })

            // Update wallet balance
            const updatedWallet = await tx.wallet.update({
                where: { id: wallet.id },
                data: {
                    balance: {
                        [type === 'CREDIT' ? 'increment' : 'decrement']: parseFloat(amount),
                    },
                },
                include: {
                    transactions: {
                        orderBy: { createdAt: 'desc' },
                        take: 50,
                    },
                },
            })

            return { transaction, wallet: updatedWallet }
        })

        return NextResponse.json(result)
    } catch (error) {
        console.error('Error creating transaction:', error)
        return NextResponse.json(
            { error: 'Failed to create transaction' },
            { status: 500 }
        )
    }
}
