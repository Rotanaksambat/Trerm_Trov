import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto, QueryProductsDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly productsRepo: Repository<Product>,
  ) {}

  async findAll(query: QueryProductsDto) {
    return this.productsRepo.find({
      where: {
        ...(query.category ? { category: query.category } : {}),
        ...(query.search ? { nameEn: ILike(`%${query.search}%`) } : {}),
      },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const product = await this.productsRepo.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Product ${id} was not found.`);
    }
    return product;
  }

  async create(dto: CreateProductDto) {
    const product = this.productsRepo.create(dto);
    return this.productsRepo.save(product);
  }

  async categories() {
    const rows = await this.productsRepo
      .createQueryBuilder('product')
      .select('DISTINCT product.category', 'category')
      .getRawMany<{ category: string }>();
    return rows.map((row) => row.category);
  }
}
