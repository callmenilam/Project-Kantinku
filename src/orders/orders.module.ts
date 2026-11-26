import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrderController } from './orders.controller.js';
import { OrderService } from './orders.service.js';

import { Order } from './entities/order.entity.js';
import { OrderItem } from './entities/order-item.entity.js';

import { User } from '../users/entities/user.entity.js';
import { Menu } from '../menus/entities/menu.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Order,
      OrderItem,
      User,
      Menu,
    ]),
  ],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrdersModule {}
