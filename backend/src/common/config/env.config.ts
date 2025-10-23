import dotenvFlow from 'dotenv-flow';
dotenvFlow.config();
export interface EnvConfigurationModel {
  // App
  environment: 'development' | 'production' | 'local';
  // Database
  postgres_host: string;
  postgres_port: number;
  postgres_username: string;
  postgres_password: string;
  postgres_database: string;
  sequelize_dialect: string;
  // Redis
  redis_host: string;
  redis_port: number;
  redis_password?: string;
  redis_ttl: number;
  // Bull board
  bull_board_user: string;
  bull_board_password: string;
}

export const EnvConfiguration = (): EnvConfigurationModel => ({
  // App
  environment:
    (process.env.NODE_ENV as
      | EnvConfigurationModel['environment']
      | undefined) || 'development',
  // Database
  postgres_host: process.env.POSTGRES_HOST || 'localhost',
  postgres_port: Number(process.env.POSTGRES_PORT) || 5432,
  postgres_username: process.env.POSTGRES_USERNAME || 'postgres',
  postgres_password: process.env.POSTGRES_PASSWORD || 'postgres',
  postgres_database: process.env.POSTGRES_DATABASE || 'postgres',
  sequelize_dialect: process.env.SEQUELIZE_DIALECT || 'postgres',
  // Redis
  redis_host: process.env.REDIS_HOST || 'localhost',
  redis_port: Number(process.env.REDIS_PORT) || 6379,
  redis_password: process.env.REDIS_PASSWORD || undefined,
  redis_ttl: Number(process.env.REDIS_TTL) || 3600,
  // Bull board
  bull_board_password: process.env.BULL_BOARD_PASSWORD || '',
  bull_board_user: process.env.BULL_BOARD_USER || '',
});
