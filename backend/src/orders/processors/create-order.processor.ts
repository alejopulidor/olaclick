import { Processor, OnWorkerEvent, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { QueueNames } from 'src/common/interfaces/queue-names';
import { OrdersService } from '../orders.service';
import { CreateOrderDto } from '../dto/create-order.dto';

@Processor(QueueNames.ORDERS_CREATE_ORDER, { concurrency: 2 })
@Injectable()
export class CreateOrderProcessor extends WorkerHost {
  private readonly logger = new Logger(CreateOrderProcessor.name);

  constructor(private readonly ordersService: OrdersService) {
    super();
  }

  async process(job: Job<CreateOrderDto>): Promise<any> {
    return this.ordersService.create(job.data);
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
