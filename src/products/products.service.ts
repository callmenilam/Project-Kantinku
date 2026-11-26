import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  // Mengambil semua produk
  findAll() {
    return this.productRepository.find();
  }

  // Mengambil produk berdasarkan ID
  findOne(id: number) {
    return this.productRepository.findOneBy({ id });
  }

  // Menambahkan produk
  create(data: Partial<Product>) {
    const product = this.productRepository.create(data);
    return this.productRepository.save(product);
  }

  // Mengubah produk
  async update(id: number, data: Partial<Product>) {
    await this.productRepository.update(id, data);
    return this.findOne(id);
  }

  // Menghapus produk
  async remove(id: number) {
    await this.productRepository.delete(id);
    return { message: 'Produk berhasil dihapus' };
  }
}