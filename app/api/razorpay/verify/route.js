
import Razorpay from 'razorpay'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID ,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

export async function POST(request) {
  try {
    const { payment_id, expected_method } = await request.json()

    if (!payment_id) {
      return Response.json({ error: 'payment_id is required' }, { status: 400 })
    }

    const payment = await razorpay.payments.fetch(payment_id)

    const actualMethod = payment?.method || null

    return Response.json({ ok: actualMethod === expected_method, method: actualMethod })
  } catch (error) {
    console.error('Error verifying payment method:', error)
    return Response.json({ error: 'Failed to verify payment' }, { status: 500 })
  }
}