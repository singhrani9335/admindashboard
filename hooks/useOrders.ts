"use client";

import { useEffect, useState } from "react";
import { fetchOrders } from "@/services/orderService";

export function useOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await fetchOrders();
      setOrders(data);
      setLoading(false);
    };

    load();
  }, []);

  return { orders, loading };
}