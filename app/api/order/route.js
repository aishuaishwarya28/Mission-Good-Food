import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import { generateCustomerOrderEmail } from '@/components/email-template'

const prisma = new PrismaClient()
const ses = new SESClient({ region: process.env.AWS_REGION })

export async function POST(request) {
    try {
        const { orderData, cwOrderNo } = await request.json()

        if (!orderData) {
            return NextResponse.json(
                { error: 'Order data is required' },
                { status: 400 }
            )
        }

        const customer = orderData.customerInfo

        // 1️⃣ Find user by phone
        let user = await prisma.user.findUnique({
            where: { phone: customer.phone }
        })

        if (user) {
            const updatedData = {}
            if (!user.name && customer.name) updatedData.name = customer.name
            if (!user.email && customer.email) updatedData.email = customer.email
            if (!user.addresses && customer) updatedData.addresses = [customer]

            if (Object.keys(updatedData).length > 0) {
                user = await prisma.user.update({
                    where: { id: user.id },
                    data: updatedData
                })
            }
        } else {
            // 3️⃣ Create user if not exists
            user = await prisma.user.create({
                data: {
                    phone: customer.phone,
                    name: customer.name || null,
                    email: customer.email || null,
                    addresses: customer ? [customer] : []
                }
            })
        }

        // 4️⃣ Create the order with CW order number
        const order = await prisma.order.create({
            data: {
                userId: user.id,
                orderDetails: orderData,
                cwOrderNo: cwOrderNo || null
            }
        })
        const customerEmailHtml = generateCustomerOrderEmail(orderData)
        const customerEmail = user.email
        const adminEmails = [
            "ajay@missiongoodfood.com",
            "vaishnavi@missiongoodfood.com"
        ]

        if (customerEmail) {
            const command = new SendEmailCommand({
                Source: process.env.SES_SENDER_EMAIL,
                Destination: {
                    ToAddresses: [customerEmail],
                    BccAddresses: adminEmails
                },
                Message: {
                    Subject: { Data: `We’ve received your order ${cwOrderNo || order.hash} – Mission Good Food` },
                    Body: { Html: { Data: customerEmailHtml } }
                }
            })

            await ses.send(command)
        } else {
            // If no customer email, send directly to admins only
            await ses.send(new SendEmailCommand({
                Source: process.env.SES_SENDER_EMAIL,
                Destination: { ToAddresses: adminEmails },
                Message: {
                    Subject: { Data: `New Order Placed - ${cwOrderNo || order.hash}` },
                    Body: { Html:  { Data: customerEmailHtml } }
                }
            }))
        }


        return NextResponse.json({
            message: 'Order created successfully',
            data: {
                orderId: order.id,
                hash: order.hash,
                documentNo: order.hash, // for backward compatibility
                cwOrderNo: order.cwOrderNo
            }
        })

    } catch (error) {
        console.error('Error creating order:', error)
        return NextResponse.json(
            { error: 'Failed to create order' },
            { status: 500 }
        )
    } finally {
        await prisma.$disconnect()
    }
}

export async function GET() {
    try {
        // Fetch only orderDetails from all orders
        const orders = await prisma.order.findMany({
            select: {
                orderDetails: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })

        // Extract just the orderDetails array
        const orderDetailsList = orders.map((o) => o.orderDetails)

        return NextResponse.json(orderDetailsList)
    } catch (error) {
        console.error('Error fetching order details:', error)
        return NextResponse.json(
            { error: 'Failed to fetch order details' },
            { status: 500 }
        )
    } finally {
        await prisma.$disconnect()
    }
}
