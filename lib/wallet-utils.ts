/**
 * Wallet Utility Functions
 * Helper functions for wallet operations across the application
 */

/**
 * Deduct money from wallet for an order
 * @param userId - User ID
 * @param amount - Amount to deduct
 * @param orderId - Order reference ID
 * @returns Promise<boolean> - Success status
 */
export async function deductForOrder(
    userId: number,
    amount: number,
    orderId: string
): Promise<boolean> {
    try {
        const response = await fetch("/api/wallet/transactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId,
                type: "DEBIT",
                amount,
                description: `Payment for order #${orderId}`,
                referenceId: orderId,
                referenceType: "ORDER",
            }),
        })

        if (!response.ok) {
            const error = await response.json()
            console.error("Failed to deduct from wallet:", error)
            return false
        }

        return true
    } catch (error) {
        console.error("Error deducting from wallet:", error)
        return false
    }
}

/**
 * Refund money to wallet for a cancelled/returned order
 * @param userId - User ID
 * @param amount - Amount to refund
 * @param orderId - Order reference ID
 * @returns Promise<boolean> - Success status
 */
export async function refundToWallet(
    userId: number,
    amount: number,
    orderId: string
): Promise<boolean> {
    try {
        const response = await fetch("/api/wallet/transactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId,
                type: "CREDIT",
                amount,
                description: `Refund for order #${orderId}`,
                referenceId: orderId,
                referenceType: "REFUND",
            }),
        })

        if (!response.ok) {
            const error = await response.json()
            console.error("Failed to refund to wallet:", error)
            return false
        }

        return true
    } catch (error) {
        console.error("Error refunding to wallet:", error)
        return false
    }
}

/**
 * Deduct money from wallet for a subscription
 * @param userId - User ID
 * @param amount - Amount to deduct
 * @param subscriptionId - Subscription reference ID
 * @returns Promise<boolean> - Success status
 */
export async function deductForSubscription(
    userId: number,
    amount: number,
    subscriptionId: string
): Promise<boolean> {
    try {
        const response = await fetch("/api/wallet/transactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId,
                type: "DEBIT",
                amount,
                description: `Subscription payment #${subscriptionId}`,
                referenceId: subscriptionId,
                referenceType: "SUBSCRIPTION",
            }),
        })

        if (!response.ok) {
            const error = await response.json()
            console.error("Failed to deduct for subscription:", error)
            return false
        }

        return true
    } catch (error) {
        console.error("Error deducting for subscription:", error)
        return false
    }
}

/**
 * Add reward money to wallet
 * @param userId - User ID
 * @param amount - Amount to add
 * @param description - Reward description
 * @param rewardId - Optional reward reference ID
 * @returns Promise<boolean> - Success status
 */
export async function addReward(
    userId: number,
    amount: number,
    description: string,
    rewardId?: string
): Promise<boolean> {
    try {
        const response = await fetch("/api/wallet/transactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId,
                type: "CREDIT",
                amount,
                description,
                referenceId: rewardId,
                referenceType: "REWARD",
            }),
        })

        if (!response.ok) {
            const error = await response.json()
            console.error("Failed to add reward:", error)
            return false
        }

        return true
    } catch (error) {
        console.error("Error adding reward:", error)
        return false
    }
}

/**
 * Check if user has sufficient balance
 * @param userId - User ID
 * @param amount - Amount to check
 * @returns Promise<boolean> - True if sufficient balance
 */
export async function hasSufficientBalance(
    userId: number,
    amount: number
): Promise<boolean> {
    try {
        const response = await fetch(`/api/wallet?userId=${userId}`)

        if (!response.ok) {
            return false
        }

        const wallet = await response.json()
        return wallet.balance >= amount
    } catch (error) {
        console.error("Error checking balance:", error)
        return false
    }
}

/**
 * Get wallet balance
 * @param userId - User ID
 * @returns Promise<number> - Wallet balance
 */
export async function getWalletBalance(userId: number): Promise<number> {
    try {
        const response = await fetch(`/api/wallet?userId=${userId}`)

        if (!response.ok) {
            return 0
        }

        const wallet = await response.json()
        return wallet.balance || 0
    } catch (error) {
        console.error("Error fetching balance:", error)
        return 0
    }
}

/**
 * Create Razorpay order for wallet top-up
 * @param amount - Amount to add
 * @returns Promise<any> - Razorpay order data
 */
export async function createWalletTopUpOrder(amount: number): Promise<any> {
    try {
        const response = await fetch("/api/razorpay", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                amount,
                currency: "INR",
                receipt: `wallet_topup_${Date.now()}`,
            }),
        })

        if (!response.ok) {
            throw new Error("Failed to create order")
        }

        return await response.json()
    } catch (error) {
        console.error("Error creating Razorpay order:", error)
        throw error
    }
}
