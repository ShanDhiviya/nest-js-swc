import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';

export const db_connection:TypeOrmModuleOptions & Partial<DataSourceOptions> = {
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'abc@123$',
    database: 'nestjs',
    autoLoadEntities: true,
    synchronize: true,
}
