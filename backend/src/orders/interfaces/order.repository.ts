import { CreateOrderDto } from 'src/orders/dto/create-order.dto';
import { Order } from '../entities/order.entity';
import { OrderStatus } from 'src/orders/interfaces/order.domain';

export interface IOrderRepository {
  findActiveOrders(): Promise<Order[]>;

  findById(id: number): Promise<Order | null>;

  createOrder(data: CreateOrderDto, total: number): Promise<Order>;

  updateStatus(id: number, newStatus: OrderStatus): Promise<Order>;

  deleteOrder(id: number): Promise<boolean>;
}
