import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { Category } from '../category/entities/category.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async findAll(search?: string): Promise<Product[]> {
    if (search) {
        return this.productRepository.find({
            where: { name: Like(`%${search}%`) },
            relations: ['category', 'author'],
            order: { id: 'DESC' }
        });
    }
    return this.productRepository.find({ 
        relations: ['category', 'author'],
        order: { id: 'DESC' }
    });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ 
        where: { id },
        relations: ['category', 'author']
    });
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }

  async create(createProductDto: CreateProductDto, user: User): Promise<Product> {
    const category = await this.categoryRepository.findOne({ where: { id: createProductDto.categoryId } });
    if (!category) {
        throw new NotFoundException('Category not found');
    }
    
    const product = this.productRepository.create({
        ...createProductDto,
        category,
        author: user || undefined,
    });
    return this.productRepository.save(product);
  }

  async update(id: number, updateProductDto: CreateProductDto): Promise<Product> {
     const product = await this.findOne(id);
     const category = await this.categoryRepository.findOne({ where: { id: updateProductDto.categoryId } });
     if (!category) {
        throw new NotFoundException('Category not found');
     }

     this.productRepository.merge(product, {
         name: updateProductDto.name,
         price: updateProductDto.price,
         stock: updateProductDto.stock,
         description: updateProductDto.description,
         category
     });
     
     return this.productRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const result = await this.productRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product #${id} not found`);
    }
  }
}
