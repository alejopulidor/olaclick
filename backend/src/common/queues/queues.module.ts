import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { QueueNames } from '../interfaces/queue-names';
import { QueuesService } from './queues.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: QueueNames.ORDERS_CREATE_ORDER,
      defaultJobOptions: {
        attempts: 10,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
        removeOnComplete: {
          count: 300,
          age: 3600 * 24,
        },
        removeOnFail: {
          count: 300,
          age: 3600 * 24,
        },
      },
    }),
    BullBoardModule.forFeature({
      name: QueueNames.ORDERS_CREATE_ORDER,
      adapter: BullMQAdapter,
    }),
    BullModule.registerQueue({
      name: QueueNames.ORDERS_ADVANCE_STATUS,
      defaultJobOptions: {
        attempts: 10,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
        removeOnComplete: {
          count: 300,
          age: 3600 * 24,
        },
        removeOnFail: {
          count: 300,
          age: 3600 * 24,
        },
      },
    }),
    BullBoardModule.forFeature({
      name: QueueNames.ORDERS_ADVANCE_STATUS,
      adapter: BullMQAdapter,
    }),
  ],
  providers: [QueuesService],
  exports: [BullModule, QueuesService],
})
export class QueuesModule {}
