import { Injectable, Logger, Inject } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ORDER_REPOSITORY_TOKEN } from '../interfaces/order.domain';
import { IOrderRepository } from '../interfaces/order.repository';

@Injectable()
export class OrderCleanupService {
  private readonly logger = new Logger(OrderCleanupService.name);

  constructor(
    @Inject(ORDER_REPOSITORY_TOKEN)
    private readonly orderRepository: IOrderRepository,
  ) {}

  @Cron('0 0 2 * * *')
  async cleanupOldOrders() {
    this.logger.log(
      'Starting cleanup of old SENT orders (older than 7 days)...',
    );

    try {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const allOrders = await this.orderRepository.findActiveOrders();

      const oldOrders = allOrders.filter(
        (order) => order.status === 'sent' && order.createdAt < sevenDaysAgo,
      );

      for (const order of oldOrders) {
        await this.orderRepository.deleteOrder(order.id);
        this.logger.warn(`Deleted old order: ${order.id}`);
      }

      this.logger.log(
        `Old orders cleanup completed. Deleted ${oldOrders.length} orders`,
      );
    } catch (error) {
      this.logger.error(
        `Old orders cleanup failed: ${error instanceof Error ? error.message : JSON.stringify(error)}`,
        error instanceof Error ? error.stack : undefined,
      );
    }
  }
}
