export function generateCustomerOrderEmail(order: any): string {

    const itemsHtml = order.checkout.items
        .map(
            (item: any) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
        <strong>${item.product_title}</strong><br/>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">
        ${item.quantity}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
        ₹${item.unit_price}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
        <strong>₹${item.line_price}</strong>
      </td>
    </tr>
  `,
        )
        .join("")

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f9fafb;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700;">
                Order Confirmed! 🎉
              </h1>
              <p style="margin: 10px 0 0 0; color: #d1fae5; font-size: 16px;">
                Thank you for your order
              </p>
            </td>
          </tr>

          <!-- Order Details -->
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
                Hi <strong>${order.customerInfo.name}</strong>,
              </p>
              <p style="margin: 0 0 30px 0; font-size: 16px; color: #374151; line-height: 1.6;">
                We've received your order and we're getting it ready. You'll receive a shipping confirmation email with tracking information once your order is on its way.
              </p>

              <!-- Order Number -->
              <div style="background-color: #f3f4f6; padding: 20px; border-radius: 6px; margin-bottom: 30px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding: 5px 0;">
                      <span style="color: #6b7280; font-size: 14px;">Order Number</span><br/>
                      <strong style="color: #111827; font-size: 18px;">#${order.checkout.orderNo}</strong>
                    </td>
                    <td style="padding: 5px 0; text-align: right;">
                      <span style="color: #6b7280; font-size: 14px;">Order Date</span><br/>
                      <strong style="color: #111827; font-size: 16px;">${new Date(order.orderDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</strong>
                    </td>
                  </tr>
                </table>
              </div>

              <!-- Order Items -->
              <h2 style="margin: 0 0 20px 0; font-size: 20px; color: #111827; font-weight: 600;">
                Order Summary
              </h2>
              <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e5e7eb; border-radius: 6px; overflow: hidden;">
                <thead>
                  <tr style="background-color: #f9fafb;">
                    <th style="padding: 12px; text-align: left; font-size: 14px; color: #6b7280; font-weight: 600;">Product</th>
                    <th style="padding: 12px; text-align: center; font-size: 14px; color: #6b7280; font-weight: 600;">Qty</th>
                    <th style="padding: 12px; text-align: right; font-size: 14px; color: #6b7280; font-weight: 600;">Price</th>
                    <th style="padding: 12px; text-align: right; font-size: 14px; color: #6b7280; font-weight: 600;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                  <tr>
                    <td colspan="3" style="padding: 16px; text-align: right; font-size: 18px; font-weight: 600; color: #111827;">
                      Total Amount
                    </td>
                    <td style="padding: 16px; text-align: right; font-size: 20px; font-weight: 700; color: #10b981;">
                      ₹${order.checkout.order_summary.grand_total.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <!-- Delivery Address -->
              <h2 style="margin: 40px 0 20px 0; font-size: 20px; color: #111827; font-weight: 600;">
                Delivery Address
              </h2>
              <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; border-left: 4px solid #10b981;">
                <p style="margin: 0; font-size: 16px; color: #111827; line-height: 1.8;">
                  <strong>${order.customerInfo.name}</strong><br/>
                  ${order.customerInfo.address}<br/>
                  ${order.customerInfo.gatedCommunity ? `${order.customerInfo.gatedCommunity}<br/>` : ""}
                  ${order.customerInfo.city}, ${order.customerInfo.pincode}<br/>
                  Phone: ${order.customerInfo.phone}<br/>
                  Email: ${order.customerInfo.email}
                </p>
              </div>

              <!-- Payment Method -->
              <h2 style="margin: 40px 0 20px 0; font-size: 20px; color: #111827; font-weight: 600;">
                Payment Method
              </h2>
              <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px;">
                <p style="margin: 0; font-size: 16px; color: #111827;">
                  <strong>${order.paymentMethod.toUpperCase()}</strong>
                  ${order.paymentDetails?.transactionId ? `<br/><span style="color: #6b7280; font-size: 14px;">Transaction ID: ${order.paymentDetails.transactionId}</span>` : ""}
                </p>
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">
                Need help? Contact us at <a href="mailto:support@missiongoodfood.com" style="color: #10b981; text-decoration: none;">support@missiongoodfood.com</a>
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © ${new Date().getFullYear()} Mission Good Food. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}