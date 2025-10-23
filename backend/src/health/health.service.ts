import { Inject, Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

export interface HealthStatus {
  status: 'ok' | 'error';
  timestamp: string;
  uptime: number;
  database: 'connected' | 'disconnected';
  redis: 'connected' | 'disconnected';
}

@Injectable()
export class HealthService {
  constructor(
    @InjectConnection() private readonly sequelize: Sequelize,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async getHealthStatus(): Promise<HealthStatus> {
    const timestamp = new Date().toISOString();
    const uptime = process.uptime();

    // Check database connection
    let databaseStatus: 'connected' | 'disconnected' = 'disconnected';
    try {
      await this.sequelize.authenticate();
      databaseStatus = 'connected';
    } catch (error) {
      console.error(
        'Database health check failed:',
        error instanceof Error ? error.message : String(error),
      );
    }

    // Check Redis connection
    let redisStatus: 'connected' | 'disconnected' = 'disconnected';
    try {
      await this.cacheManager.get('health-check');
      redisStatus = 'connected';
    } catch (error) {
      console.error(
        'Redis health check failed:',
        error instanceof Error ? error.message : String(error),
      );
    }

    const isHealthy =
      databaseStatus === 'connected' && redisStatus === 'connected';

    return {
      status: isHealthy ? 'ok' : 'error',
      timestamp,
      uptime,
      database: databaseStatus,
      redis: redisStatus,
    };
  }
}
