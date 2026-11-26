import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';

import { OrderService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';
import { ApiBody, ApiTags } from '@nestjs/swagger';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly orderService: OrderService,
  ) {}

  // Menampilkan semua pesanan
  @Get()
  findAll() {
    return this.orderService.findAll();
  }

  // Menampilkan detail pesanan
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.orderService.findOne(id);
  }

  // Membuat pesanan
  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.orderService.create(createOrderDto);
  }

  // Mengubah status pesanan
  @Put(':id/status')
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      status: {
        type: 'string',
        enum: [
          'PENDING',
          'PREPARING',
          'READY',
          'COMPLETED',
          'CANCELLED',
        ],
        example: 'PREPARING',
      },
    },
    required: ['status'],
  },
})
updateStatus(
  @Param('id', ParseUUIDPipe) id: string,
  @Body() updateOrderStatusDto: UpdateOrderStatusDto,
) {
  return this.orderService.updateStatus(
    id,
    updateOrderStatusDto.status,
  );
}

  // Menghapus pesanan
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.orderService.remove(id);
  }

  
}
