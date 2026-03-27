'use client';

import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const payNow = async () => {
    try {
      const response = await fetch("/api/orders/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      console.log("Payment Response:", data);
    } catch (error) {
      console.error("Payment Error:", error);
    }
  };
  payNow();
  }, []);

  

  return (
    <div>
      <h1 className="text-3xl font-bold underline">Checkout</h1>
    </div>
  );
}


