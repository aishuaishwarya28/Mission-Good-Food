import { OrderTracker } from "@/components/order-tracker"

export default function TrackOrderPage({ params }: { params: { orderId: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <OrderTracker orderId={params.orderId} />
    </div>
  )
}
