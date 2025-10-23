import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { QueueNames } from '../interfaces/queue-names';
import { CreateOrderDto } from 'src/orders/dto/create-order.dto';

@Injectable()
export class QueuesService {
  constructor(
    @InjectQueue(QueueNames.ORDERS_CREATE_ORDER)
    private readonly createOrderQueue: Queue,
    @InjectQueue(QueueNames.ORDERS_ADVANCE_STATUS)
    private readonly advanceOrderStatusQueue: Queue,
  ) {}

  createOrder(data: CreateOrderDto) {
    return this.createOrderQueue.add('create-order', data);
  }

  advanceOrderStatus(id: number) {
    return this.advanceOrderStatusQueue.add('advance-order-status', { id });
  }
}
