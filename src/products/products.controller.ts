import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';

import { CreateProductDto } from './dto/create-product.dto.js';
import { ProductsService } from './products.service.js';
import { Product } from './product.entity.js';
import { ApiTags, ApiBody } from '@nestjs/swagger';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) {}

  // Mengambil semua produk
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // Mengambil produk berdasarkan ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }
  // Menambahkan product
   @Post()
create(@Body() data: CreateProductDto) {
  console.log('DATA DARI SWAGGER:', data);
  return this.productsService.create(data);
}
  // Mengubah produk
  @Put(':id')
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      description: { type: 'string' },
      price: { type: 'number' },
      stock: { type: 'number' },
    },
  },
})
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() data: Partial<Product>,
) {
  return this.productsService.update(id, data);
}
  // Menghapus produk
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }
}