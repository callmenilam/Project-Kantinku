import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity.js';
import { OrderItem } from './entities/order-item.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Menu } from '../menus/entities/menu.entity.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

// Menampilkan semua pesanan
async findAll(): Promise<Order[]> {
  return this.orderRepository.find({
    relations: {
      user: true,
      items: {
        menu: true,
      },
    },
    order: {
      createdAt: 'DESC',
    },
  });
}
  // Menampilkan satu pesanan berdasarkan ID
async findOne(id: string): Promise<Order> {
  const order = await this.orderRepository.findOne({
    where: { id },
    relations: {
      user: true,
      items: {
        menu: true,
      },
    },
  });

  if (!order) {
    throw new NotFoundException(
      `Pesanan dengan ID ${id} tidak ditemukan`,
    );
  }

  return order;
}

  // Membuat pesanan baru
  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const user = await this.userRepository.findOne({
      where: { id: createOrderDto.userId },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    let totalPrice = 0;
    const orderItems: OrderItem[] = [];

    for (const item of createOrderDto.items) {
      const menu = await this.menuRepository.findOne({
        where: { id: item.menuId },
      });

      if (!menu) {
        throw new NotFoundException(
          `Menu dengan ID ${item.menuId} tidak ditemukan`,
        );
      }

      if (!menu.isAvailable || menu.stock < item.quantity) {
        throw new BadRequestException(
          `Menu ${menu.name} tidak tersedia atau stok tidak mencukupi`,
        );
      }

      const subtotal = menu.price * item.quantity;
      totalPrice += subtotal;

      const orderItem = this.orderItemRepository.create({
        menuId: menu.id,
        quantity: item.quantity,
        priceAtOrder: menu.price,
        subtotal,
      });

      orderItems.push(orderItem);
    }

    const order = this.orderRepository.create({
      userId: user.id,
      pickupTime: createOrderDto.pickupTime,
      notes: createOrderDto.notes,
      totalPrice,
      status: OrderStatus.PENDING,
      items: orderItems,
    });

    return this.orderRepository.save(order);
  }

  // Mengubah status pesanan
  async updateStatus(
    id: string,
    status: OrderStatus,
  ): Promise<Order> {
    const order = await this.findOne(id);

    order.status = status;

    return this.orderRepository.save(order);
  }

  // Menghapus pesanan
  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);

    await this.orderRepository.remove(order);
  }
}
