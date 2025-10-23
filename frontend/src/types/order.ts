export interface OrderItem {
  id: number;
  orderId: number;
  description: string;
  quantity: number;
  unitPrice: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: number;
  clientName: string;
  status: "initiated" | "sent" | "delivered" | "cancelled";
  total: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface OrdersResponse {
  orders: Order[];
  total: number;
  totalRevenue: number;
  averageOrderValue: number;
}
