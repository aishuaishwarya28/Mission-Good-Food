


import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
   
    const { orderData } = await request.json();
   

    const orderLinesFinal = [];
    const data = orderData.checkout.items;
  

    for (let index = 0; index < data.length; index++) {
      const element = data[index];

      const obj = {
        productName: element.product_title,
        sku: element.sku,
        quantity: element.quantity,
        batchId: "",
        unitPrice: parseFloat(element.unit_price),
        taxRate: parseFloat(element.tax_rate),
        discountAmount: element.total_discount,
        promoName: "",
        netList: parseFloat(element.unit_price),
        unitTax: 0,
        lineTax: 0,
        lineNet: parseFloat(element.line_price),
        lineGross: parseFloat(element.line_price),
        netUnit: parseFloat(element.unit_price),
        netStd: parseFloat(element.unit_price),
        listPrice: parseFloat(element.unit_price),
        grossUnit: parseFloat(element.unit_price),
        grossStd: parseFloat(element.unit_price),
        grossList: parseFloat(element.unit_price),
        tax: [
          {
            tax: "GST 18% (CGST 9% + SGST9%)",
            taxableAmt: 0,
            taxAmt: 0
          }
        ]
      };
      orderLinesFinal.push(obj);
    
    }

  
    const finalOrderData = {
      orders: [
        {
          orderNo: orderData.checkout.orderNo,
          orderId: orderData.checkout.orderId,
          businessUnit: process.env.BUSINESS_UNIT_ID,
          isOnline: "Y",
          till: "BMD1",
          saleType: "Cash & Carry",
          customerCode: orderData.checkout.customerCode,
          customerName: orderData.checkout.customerName,
          productQty: 1,
          productCount: 1,
          salesRep: "Michel",
          returnOrder: "Y",
          returnOrderNo: "",
          layAway: "N",
          discountTotal: 0,
          taxTotal: orderData.checkout.order_summary.tax_amount,
          netTotal: orderData.checkout.order_summary.subtotal,
          grossTotal: orderData.checkout.order_summary.grand_total,
          orderLines: orderLinesFinal,
          billing_address: {
            line1: orderData?.checkout?.billing_address?.address1,
            line2: orderData?.checkout?.billing_address?.address2,
            postal_code: orderData?.checkout?.billing_address?.postal_code,
            phone: orderData?.checkout?.billing_address?.phone,
            city: orderData?.checkout?.billing_address?.city,
            country: orderData?.checkout?.billing_address?.country,
            region: orderData?.checkout?.billing_address?.region,
            name: orderData?.checkout?.customer?.name,
            email: orderData?.checkout?.customer?.email
          },
          shipping_address: {
            line1: orderData?.checkout?.shipping_address?.address1,
            line2: orderData?.checkout?.shipping_address?.address2,
            postal_code: orderData?.checkout?.shipping_address?.postal_code,
            phone: orderData?.checkout?.shipping_address?.phone,
            city: orderData?.checkout?.shipping_address?.city,
            country: orderData?.checkout?.shipping_address?.country,
            region: orderData?.checkout?.shipping_address?.region,
            name: orderData?.checkout?.customer?.name,
            email: orderData?.checkout?.customer?.email
          },
          orderTax: [
            {
              tax: "GST 18% (CGST 9% + SGST9%)",
              taxableAmt: orderData.checkout.order_summary.grand_total,
              taxAmt: 0
            }
          ],
          coupons: [],
          giftCards: [],
          paymentMethods: [
            {
              paymentMethod: null,
              paidAmount: orderData.checkout.order_summary.grand_total
            }
          ],
          loyaltyProgram: null,
          loyaltyAccumulation: {
            points: 0
          }
        }
      ]
    };

  

    const apiResponse = await axios.post(`${process.env.HUB_API_URL}/orders/sales`, finalOrderData, {
      headers: {
        'accept': 'application/json',
        'api_key': process.env.api_key,
        'Content-Type': 'application/json'
      }
    });

  

    if (apiResponse.status === 200) {
     
      return NextResponse.json({ message: 'Order created successfully', data: apiResponse.data });
    } else {
    
      return NextResponse.json({ message: 'Error creating order', error: apiResponse.data }, { status: apiResponse.status });
    }

  } catch (error: any) {
    console.error('Error in order processing:', {
      message: error.message,
      stack: error.stack
    });
    return NextResponse.json({ message: 'Failed to create order', error: error.message }, { status: 500 });
  }
}