import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Order } from './entities/order.entity';
import { SequelizeOrderRepository } from './repositories/sequelize-order.repository';
import { ORDER_REPOSITORY_TOKEN } from './interfaces/order.domain';
import { OrderItem } from './entities/order-item.entity';
import { OrderCleanupService } from './services/order-cleanup.service';
import { QueuesModule } from 'src/common/queues/queues.module';
import { CreateOrderProcessor } from './processors/create-order.processor';
import { AdvanceOrderProcessor } from './processors/advance-order.processor';

@Module({
  controllers: [OrdersController],
  providers: [
    OrdersService,
    OrderCleanupService,
    SequelizeOrderRepository,
    CreateOrderProcessor,
    AdvanceOrderProcessor,
    {
      provide: ORDER_REPOSITORY_TOKEN,
      useClass: SequelizeOrderRepository,
    },
  ],
  imports: [SequelizeModule.forFeature([Order, OrderItem]), QueuesModule],
})
export class OrdersModule {}
