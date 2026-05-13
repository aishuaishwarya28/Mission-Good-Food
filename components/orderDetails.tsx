"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Package, CreditCard, MapPin, User } from "lucide-react";

export default function OrderDetailsAccordion({ order }: any) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (!order) return <p className="text-gray-500">No order found.</p>;

    const {
        id,
        status,
        orderDate,
        checkout,
        paymentMethod,
        estimatedDelivery,
    } = order;

    const {
        order_summary,
        items,
        customer,
        orderNo,
        billing_address,
        shipping_address,
    } = checkout || {};

    return (
        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white hover:shadow-md transition-all">
            {/* === Summary Row === */}
            <div
                className="flex justify-between items-center px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex justify-between w-full">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">OrderNo:{orderNo}</span>
                        <span>Date:{new Date(orderDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <span className="hidden md:inline text-gray-300">•</span>
                        <span className="font-semibold text-gray-900">Total: ₹{order_summary?.grand_total?.toLocaleString('en-IN')}</span>
                        <span className="hidden md:inline text-gray-300">•</span>
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Payment:{paymentMethod}</span>
                    </div>
                </div>
                <div>
                    {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                </div>
            </div>

            {/* === Expanded Content === */}
            {isExpanded && (
                <div className="px-6 py-6 border-t border-gray-100 bg-gray-50">
                    <div className="space-y-6">
                        {/* Customer Info */}
                        <div className="bg-white rounded-lg p-5 border border-gray-200">
                            <div className="flex items-center gap-2 mb-3">
                                <User className="w-5 h-5 text-gray-600" />
                                <h3 className="font-semibold text-gray-900">Customer Information</h3>
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p className="font-medium text-gray-900">{customer?.name}</p>
                                <p>{customer?.email}</p>
                                <p>{customer?.phone}</p>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="bg-white rounded-lg p-5 border border-gray-200">
                            <div className="flex items-center gap-2 mb-4">
                                <Package className="w-5 h-5 text-gray-600" />
                                <h3 className="font-semibold text-gray-900">Order Items</h3>
                            </div>
                            <div className="overflow-x-auto -mx-5 px-5">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-200">
                                            <th className="text-left py-3 px-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">Product</th>
                                            <th className="text-center py-3 px-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">SKU</th>
                                            <th className="text-center py-3 px-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">Qty</th>
                                            <th className="text-right py-3 px-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">Unit Price</th>
                                            <th className="text-right py-3 px-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {items?.map((item: any, i: number) => (
                                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                                                <td className="py-3 px-2 text-sm text-gray-900">{item.product_title}</td>
                                                <td className="py-3 px-2 text-sm text-gray-600 text-center">{item.sku}</td>
                                                <td className="py-3 px-2 text-sm text-gray-900 text-center font-medium">{item.quantity}</td>
                                                <td className="py-3 px-2 text-sm text-gray-600 text-right">₹{item.unit_price?.toLocaleString('en-IN')}</td>
                                                <td className="py-3 px-2 text-sm text-gray-900 text-right font-semibold">₹{item.line_price?.toLocaleString('en-IN')}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Order Summary & Shipping Address */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Order Summary */}
                            <div className="bg-white rounded-lg p-5 border border-gray-200">
                                <div className="flex items-center gap-2 mb-4">
                                    <CreditCard className="w-5 h-5 text-gray-600" />
                                    <h3 className="font-semibold text-gray-900">Payment Summary</h3>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span>₹{order_summary?.subtotal?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tax</span>
                                        <span>₹{order_summary?.tax_amount?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Delivery Fee</span>
                                        <span>₹{order_summary?.deliveryFee?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between font-semibold text-gray-900 text-base">
                                        <span>Grand Total</span>
                                        <span>₹{order_summary?.grand_total?.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Address */}
                            <div className="bg-white rounded-lg p-5 border border-gray-200">
                                <div className="flex items-center gap-2 mb-4">
                                    <MapPin className="w-5 h-5 text-gray-600" />
                                    <h3 className="font-semibold text-gray-900">Shipping Address</h3>
                                </div>
                                {shipping_address ? (
                                    <AddressCard address={shipping_address} />
                                ) : (
                                    <p className="text-sm text-gray-500">No shipping address available.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ✅ Reusable address block
function AddressCard({ address }: any) {
    return (
        <div className="text-sm leading-relaxed space-y-1 text-gray-600">
            <p className="font-semibold text-gray-900">{address.name}</p>
            <p>{address.address1}</p>
            {address.address2 && <p>{address.address2}</p>}
            <p>
                {address.city}, {address.region}, {address.country}
            </p>
            <p>PIN: {address.postal_code}</p>
            <p className="pt-2 border-t border-gray-100 mt-2">{address.email}</p>
            <p>{address.phone}</p>
        </div>
    );
}