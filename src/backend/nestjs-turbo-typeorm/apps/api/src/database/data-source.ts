import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';
import { UserEntity } from '../modules/users/user.entity';

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [UserEntity],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
});
