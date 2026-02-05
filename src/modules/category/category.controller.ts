import { Controller, Get, Post, Body, Param, Render, Res, Req, Query, UseGuards } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import type { Response } from 'express';
import { AuthenticatedGuard } from '../../common/guards/authenticated.guard';

@Controller('category')
@UseGuards(AuthenticatedGuard)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  @Render('category/index')
  async index(@Query('search') search: string) {
    const categories = await this.categoryService.findAll(search);
    return { title: 'Categories', categories, search };
  }

  @Get('create')
  @Render('category/create')
  createPage() {
    return { title: 'Create Category' };
  }

  @Post()
  async create(@Body() createCategoryDto: CreateCategoryDto, @Res() res: Response) {
    await this.categoryService.create(createCategoryDto);
    return res.redirect('/category');
  }

  @Get(':id')
  @Render('category/detail')
  async findOne(@Param('id') id: string) {
    const category = await this.categoryService.findOne(+id);
    return { title: 'Category Detail', category };
  }

  @Get(':id/edit')
  @Render('category/edit')
  async editPage(@Param('id') id: string) {
    const category = await this.categoryService.findOne(+id);
    return { title: 'Edit Category', category };
  }

  @Post(':id/edit')
  async update(@Param('id') id: string, @Body() updateCategoryDto: CreateCategoryDto, @Res() res: Response) {
    await this.categoryService.update(+id, updateCategoryDto);
    return res.redirect('/category');
  }

  @Post(':id/delete')
  async remove(@Param('id') id: string, @Res() res: Response) {
    await this.categoryService.remove(+id);
    return res.redirect('/category');
  }
}
