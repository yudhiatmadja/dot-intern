import { Controller, Get, Post, Body, Param, Render, Res, Req, Query, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import type { Response } from 'express';
import { AuthenticatedGuard } from '../../common/guards/authenticated.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../category/entities/category.entity';
import { Repository } from 'typeorm';

@Controller('product')
@UseGuards(AuthenticatedGuard)
export class ProductController {
  constructor(
      private readonly productService: ProductService,
      @InjectRepository(Category)
      private categoryRepository: Repository<Category>
  ) {}

  @Get()
  @Render('product/index')
  async index(@Query('search') search: string) {
    const products = await this.productService.findAll(search);
    return { title: 'Products', products, search };
  }

  @Get('create')
  @Render('product/create')
  async createPage() {
    const categories = await this.categoryRepository.find();
    return { title: 'Create Product', categories };
  }

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @Res() res: Response, @Req() req: any) {
    const user = req.session.user; // Use session user
    console.log('Creating product with user:', user); // DEBUG LOG
    await this.productService.create(createProductDto, user);
    return res.redirect('/product');
  }

  @Get(':id')
  @Render('product/detail')
  async findOne(@Param('id') id: string) {
    const product = await this.productService.findOne(+id);
    return { title: 'Product Detail', product };
  }

  @Get(':id/edit')
  @Render('product/edit')
  async editPage(@Param('id') id: string) {
    const product = await this.productService.findOne(+id);
    const categories = await this.categoryRepository.find();
    return { title: 'Edit Product', product, categories };
  }

  @Post(':id/edit')
  async update(@Param('id') id: string, @Body() updateProductDto: CreateProductDto, @Res() res: Response) {
    await this.productService.update(+id, updateProductDto);
    return res.redirect('/product');
  }

  @Post(':id/delete')
  async remove(@Param('id') id: string, @Res() res: Response) {
    await this.productService.remove(+id);
    return res.redirect('/product');
  }
}
