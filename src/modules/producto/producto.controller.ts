import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ApiTags } from '@nestjs/swagger';
import { Req } from '@nestjs/common';
import type { Request } from 'express';
import { last } from 'rxjs';


@ApiTags('producto')
@Controller('producto')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Post()
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.productoService.create(createProductoDto);
  }

  @Get()
  findAll() {
    return this.productoService.findAll();
  }

  @Get('back')
  async backend(@Req()req: Request){
    const builder=this.productoService.queryBuilder('producto');
    if (req.query.q){
      builder.where("productos.nombre LIKE :q",{q:`%${req.query.q}%`});
    }

    const sort:any=req.query.sort;
    if (sort){
      builder.orderBy('producto.precios', sort.toUpperCase());
    } 
    const page:number=parseInt(req.query.page as string) || 1
    const limit = 10;

    builder.offset((page-1)*limit).limit(limit); 

    const total = await builder.getCount();

    return {
      data: await builder.getMany(),
      total:total,
      page,
      last_page: Math.ceil(total/limit)
    }
    ///return builder.getMany();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductoDto: UpdateProductoDto) {
    return this.productoService.update(+id, updateProductoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productoService.remove(+id);
  }
}
