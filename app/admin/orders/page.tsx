"use client";

import React, { useEffect, useState } from "react";
import styles from '../../styles/common.module.css'
import OrderDetailsAccordion from "@/components/orderDetails";

const Page = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
   
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/order`);
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to fetch orders");
        }
        const data = await res.json();
        setOrders(data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false)
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading orders...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* <h1 className="text-xl font-bold mb-4">Orders</h1> */}
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order: any,i:number) => (
          <div key={i} className="max-w-4xl mx-auto p-4">
            <OrderDetailsAccordion order={order} />
          </div>
        ))
      )}
    </div>
  );
};

export default Page;