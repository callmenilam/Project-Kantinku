import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Order } from './order.entity.js';
import { Menu } from '../../menus/entities/menu.entity.js';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  orderId: string;

  @ManyToOne(() => Order, (order) => order.items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: Relation<Order>;

  @Column({ type: 'uuid' })
  menuId: string;

  @ManyToOne(() => Menu, (menu) => menu.orderItems, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'menuId' })
  menu: Relation<Menu>;

  @Column({ type: 'int' })
  quantity: number;

  // Menyimpan harga menu saat transaksi dibuat
  @Column({ type: 'int' })
  priceAtOrder: number;

  @Column({ type: 'int' })
  subtotal: number;
}
