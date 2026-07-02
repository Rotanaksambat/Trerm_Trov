import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Centralizing this here (instead of inline in AppModule) means the seed
// script and any future CLI tools can import the exact same connection
// settings instead of drifting out of sync.
export default registerAs(
  'database',
  (): TypeOrmModuleOptions => ({
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? 'trov',
    password: process.env.DB_PASSWORD ?? 'trov_dev_password',
    database: process.env.DB_NAME ?? 'trov_db',
    autoLoadEntities: true,
    // synchronize is fine for a thesis demo; swap for migrations before
    // anything resembling production.
    synchronize: true,
    logging: process.env.NODE_ENV === 'development',
  }),
);
