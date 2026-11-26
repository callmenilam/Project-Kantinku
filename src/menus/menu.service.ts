
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Menu } from './entities/menu.entity.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

  // Mengambil semua menu
  async findAll(): Promise<Menu[]> {
    return this.menuRepository.find();
  }

  // Mengambil menu berdasarkan ID
  async findOne(id: string): Promise<Menu> {
    const menu = await this.menuRepository.findOne({
      where: { id },
    });

    if (!menu) {
      throw new NotFoundException(
        `Menu dengan ID ${id} tidak ditemukan`,
      );
    }

    return menu;
  }

  // Menambahkan menu baru
  async create(createMenuDto: CreateMenuDto): Promise<Menu> {
    const menu = this.menuRepository.create(createMenuDto);
    return this.menuRepository.save(menu);
  }


  // Mengubah menu berdasarkan ID
  async update(
    id: string,
    updateMenuDto: UpdateMenuDto,
  ): Promise<Menu> {
    const menu = await this.findOne(id);

    Object.assign(menu, updateMenuDto);

    return this.menuRepository.save(menu);
  }

  async remove(id: string): Promise<void> {
  const menu = await this.findOne(id);
  await this.menuRepository.remove(menu);
}

}
