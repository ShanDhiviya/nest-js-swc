import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProfileModule } from './profile/profile.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { db_connection } from './core';
import { CuisineModule } from './cuisine/cuisine.module';
import { RestaurantModule } from './restaurant/restaurant.module';


@Module({
  imports: [TypeOrmModule.forRootAsync({
    imports:[],
    inject: [],
    useFactory: () => {
      return db_connection;
    },
  }),
    UsersModule, AuthModule, ProfileModule, CuisineModule, RestaurantModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
