import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import Razorpay from 'razorpay'
import crypto from 'crypto'

const prisma = new PrismaClient()

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

// POST - Add money to wallet after successful payment
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const {
            userId,
            amount,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = body

        if (!userId || !amount || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Verify Razorpay signature
        const sign = razorpay_order_id + '|' + razorpay_payment_id
        const expectedSign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
            .update(sign.toString())
            .digest('hex')

        if (razorpay_signature !== expectedSign) {
            return NextResponse.json(
                { error: 'Invalid payment signature' },
                { status: 400 }
            )
        }

        // Verify payment status with Razorpay
        const payment = await razorpay.payments.fetch(razorpay_payment_id)

        if (payment.status !== 'captured' && payment.status !== 'authorized') {
            return NextResponse.json(
                { error: 'Payment not successful' },
                { status: 400 }
            )
        }

        // Get or create wallet
        let wallet = await prisma.wallet.findUnique({
            where: { userId: parseInt(userId) },
        })

        if (!wallet) {
            wallet = await prisma.wallet.create({
                data: {
                    userId: parseInt(userId),
                    balance: 0,
                },
            })
        }

        // Add money to wallet and create transaction
        const updatedWallet = await prisma.$transaction(async (tx) => {
            // Create transaction record
            await tx.walletTransaction.create({
                data: {
                    walletId: wallet!.id,
                    type: 'CREDIT',
                    amount: parseFloat(amount),
                    description: 'Wallet top-up via Razorpay',
                    referenceId: razorpay_payment_id,
                    referenceType: 'TOPUP',
                },
            })

            // Update wallet balance
            const updated = await tx.wallet.update({
                where: { id: wallet!.id },
                data: {
                    balance: {
                        increment: parseFloat(amount),
                    },
                },
                include: {
                    transactions: {
                        orderBy: { createdAt: 'desc' },
                        take: 50,
                    },
                },
            })

            return updated
        })

        return NextResponse.json({
            success: true,
            wallet: updatedWallet,
            message: 'Money added successfully',
        })
    } catch (error) {
        console.error('Error adding money to wallet:', error)
        return NextResponse.json(
            { error: 'Failed to add money to wallet' },
            { status: 500 }
        )
    }
}
