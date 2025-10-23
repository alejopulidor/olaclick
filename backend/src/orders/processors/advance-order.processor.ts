import { Processor, OnWorkerEvent, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { QueueNames } from 'src/common/interfaces/queue-names';
import { OrdersService } from '../orders.service';

@Processor(QueueNames.ORDERS_ADVANCE_STATUS, { concurrency: 2 })
@Injectable()
export class AdvanceOrderProcessor extends WorkerHost {
  private readonly logger = new Logger(AdvanceOrderProcessor.name);

  constructor(private readonly ordersService: OrdersService) {
    super();
  }

  async process(job: Job<{ id: number }>): Promise<any> {
    const orderId = job.data.id;
    try {
      return await this.ordersService.advanceStatus(orderId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.warn(
          `Job ${job.id} - Order with ID ${orderId} not found. Skipping.`,
        );
        return;
      }
      throw error;
    }
  }

  @OnWorkerEvent('completed')
  onCompleted(job: Job) {
    this.logger.log(`Job ${job.id} completado.`);
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job, error: Error) {
    this.logger.error(`Job ${job.id} falló: ${error.message}`);
  }
}
