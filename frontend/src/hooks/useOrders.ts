import { useEffect, useState } from "react";

import { type Order } from "../types/order";
import { OrderService } from "../services/orderService";

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const ordersData = await OrderService.getOrders();
      setOrders(ordersData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const advanceOrderStatus = async (orderId: number) => {
    try {
      await OrderService.advanceOrderStatus(orderId);
      // Recargar las órdenes para obtener los datos actualizados
      await fetchOrders();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Error al avanzar el estado de la orden"
      );
    }
  };

  const createOrder = async (orderData: {
    clientName: string;
    items: Array<{
      description: string;
      quantity: number;
      unitPrice: number;
    }>;
  }) => {
    try {
      await OrderService.createOrder(orderData);
      // Recargar las órdenes para mostrar la nueva orden
      await fetchOrders();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear la orden");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    fetchOrders,
    advanceOrderStatus,
    createOrder,
  };
};
