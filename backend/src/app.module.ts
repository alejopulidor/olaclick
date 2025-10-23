import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  EnvConfiguration,
  EnvConfigurationModel,
} from './common/config/env.config';

import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule } from '@nestjs/bullmq';
import { CacheModule } from '@nestjs/cache-manager';
import { CommonModule } from './common/common.module';
import { ExpressAdapter } from '@bull-board/express';
import { HealthModule } from './health/health.module';
import { Module } from '@nestjs/common';
import { Order } from './orders/entities/order.entity';
import { OrderItem } from './orders/entities/order-item.entity';
import { OrdersModule } from './orders/orders.module';
import { QueuesModule } from './common/queues/queues.module';
import { RedisOptions } from 'bullmq';
import { ScheduleModule } from '@nestjs/schedule';
import { SequelizeModule } from '@nestjs/sequelize';
import basicAuth from 'express-basic-auth';
import { redisStore } from 'cache-manager-redis-yet';

@Module({
  imports: [
    CommonModule,
    ConfigModule.forRoot({
      load: [EnvConfiguration],
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<EnvConfigurationModel>) => ({
        dialect: configService.get('sequelize_dialect'),
        host: configService.get('postgres_host'),
        port: configService.get('postgres_port'),
        username: configService.get('postgres_username'),
        password: configService.get('postgres_password'),
        database: configService.get('postgres_database'),
        models: [Order, OrderItem],
        autoLoadModels: true,
        logging: () => configService.get('environment') !== 'production',
      }),
      inject: [ConfigService],
    }),
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      useFactory: async (
        configService: ConfigService<EnvConfigurationModel>,
      ) => ({
        store: await redisStore({
          socket: {
            host: configService.get('redis_host'),
            port: configService.get('redis_port'),
          },
          password: configService.get('redis_password'),
          ttl: 5 * 1000,
        }),
      }),
      inject: [ConfigService],
    }),
    BullModule.forRootAsync({
      useFactory: (configService: ConfigService<EnvConfigurationModel>) => {
        const redisHost = configService.getOrThrow<string>('redis_host');
        const redisPort = configService.getOrThrow<number>('redis_port');
        const redisPassword =
          configService.getOrThrow<string>('redis_password');
        const environment = configService.getOrThrow<string>('environment');
        const connectionOptions: RedisOptions = {
          host: redisHost,
          port: redisPort,
          password: redisPassword,
        };
        if (
          environment === 'production' &&
          redisHost !== 'redis' &&
          redisHost !== 'localhost'
        ) {
          connectionOptions.enableTLSForSentinelMode = true;
          connectionOptions.tls = {
            rejectUnauthorized: false,
          };
        }
        return {
          connection: connectionOptions,
        };
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }),
    BullBoardModule.forRootAsync({
      useFactory: (configService: ConfigService<EnvConfigurationModel>) => {
        const username = configService.getOrThrow<string>('bull_board_user');
        const password = configService.getOrThrow<string>(
          'bull_board_password',
        );
        return {
          route: '/admin/queues',
          adapter: ExpressAdapter,
          middleware: [
            basicAuth({
              users: { [username]: password },
              challenge: true,
            }),
          ],
        };
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }),
    ScheduleModule.forRoot(),
    OrdersModule,
    QueuesModule,
    HealthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
