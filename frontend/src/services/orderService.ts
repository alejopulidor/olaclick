import { type Order } from "../types/order";

import apiClient from "../config/api";

export class OrderService {
  static async getOrders(): Promise<Order[]> {
    try {
      const response = await apiClient.get<Order[]>("/orders");
      return response.data;
    } catch (error) {
      console.error("Error fetching orders:", error);
      throw new Error("No se pudieron cargar las órdenes");
    }
  }

  static async advanceOrderStatus(id: number): Promise<void> {
    try {
      await apiClient.post(`/orders/${id}/advance`);
    } catch (error) {
      console.error(`Error advancing order ${id}:`, error);
      throw new Error("No se pudo avanzar el estado de la orden");
    }
  }

  static async createOrder(orderData: {
    clientName: string;
    items: Array<{
      description: string;
      quantity: number;
      unitPrice: number;
    }>;
  }): Promise<Order> {
    try {
      const response = await apiClient.post<Order>("/orders", orderData);
      return response.data;
    } catch (error) {
      console.error("Error creating order:", error);
      throw new Error("No se pudo crear la orden");
    }
  }

  static calculateOrderStats(orders: Order[]): {
    totalOrders: number;
    totalRevenue: number;
    averageOrderValue: number;
  } {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce(
      (sum, order) => sum + parseFloat(order.total),
      0
    );
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    return {
      totalOrders,
      totalRevenue,
      averageOrderValue,
    };
  }
}
