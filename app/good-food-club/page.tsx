import type { Metadata } from "next"
import { GoodFoodClubContent } from "@/components/good-food-club-content"
import BecomePartner from "./become-a-member/page"


export const metadata: Metadata = {
    title: "Good Food Club | Mission Good Food",
    description:
        "Join the Good Food Club and enjoy exclusive benefits, discounts, and access to premium quality products.",
}

export default function GoodFoodClubPage() {
    return <BecomePartner />
}
