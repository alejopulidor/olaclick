import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { ORDER_REPOSITORY_TOKEN, OrderStatus } from './interfaces/order.domain';
import { Order } from './entities/order.entity';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { IOrderRepository } from './interfaces/order.repository';
import { QueuesService } from 'src/common/queues/queues.service';

@Injectable()
export class OrdersService {
  private readonly CACHE_KEY_ACTIVE_ORDERS = 'active_orders';
  private readonly CACHE_TTL_SECONDS = 30;

  constructor(
    @Inject(ORDER_REPOSITORY_TOKEN)
    private readonly orderRepository: IOrderRepository,
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    private readonly queuesService: QueuesService,
  ) {}

  async findAllActive(): Promise<Order[]> {
    const cachedOrders = await this.cacheManager.get<Order[]>(
      this.CACHE_KEY_ACTIVE_ORDERS,
    );

    if (cachedOrders) {
      console.log('Cache hit: Devolviendo órdenes desde Redis');
      return cachedOrders;
    }

    const orders = await this.orderRepository.findActiveOrders();

    await this.cacheManager.set(
      this.CACHE_KEY_ACTIVE_ORDERS,
      orders,
      this.CACHE_TTL_SECONDS * 1000,
    );

    console.log('Cache miss: Obteniendo órdenes de DB y guardando en Redis');
    return orders;
  }

  async createWithQueue(createOrderDto: CreateOrderDto) {
    return await this.queuesService.createOrder(createOrderDto);
  }

  async advanceStatusWithQueue(id: number) {
    return await this.queuesService.advanceOrderStatus(id);
  }

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const total = createOrderDto.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    const newOrder = await this.orderRepository.createOrder(
      createOrderDto,
      total,
    );

    await this.cacheManager.del(this.CACHE_KEY_ACTIVE_ORDERS);

    return newOrder;
  }

  async advanceStatus(id: number): Promise<Order> {
    const order = await this.orderRepository.findById(id);

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found.`);
    }

    const statusFlow: Record<OrderStatus, OrderStatus | null> = {
      initiated: 'sent',
      sent: 'delivered',
      delivered: null,
    };

    const currentStatus = order.get('status');
    const nextStatus = statusFlow[currentStatus];

    if (nextStatus === null) {
      throw new BadRequestException('Order is already delivered.');
    }

    let updatedOrder: Order;
    if (nextStatus === 'delivered') {
      await this.orderRepository.deleteOrder(order.get('id'));
      await this.cacheManager.del(this.CACHE_KEY_ACTIVE_ORDERS);

      updatedOrder = { ...order.get(), status: 'delivered' } as Order;
    } else {
      updatedOrder = await this.orderRepository.updateStatus(
        order.get('id'),
        nextStatus,
      );
      await this.cacheManager.del(this.CACHE_KEY_ACTIVE_ORDERS);
    }

    return updatedOrder;
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findById(id);

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found.`);
    }

    return order;
  }
}
