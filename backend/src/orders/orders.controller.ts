import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Post('queue')
  createWithQueue(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.createWithQueue(createOrderDto);
  }

  @Get()
  findAll() {
    return this.ordersService.findAllActive();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Post(':id/advance')
  advanceStatus(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.advanceStatus(id);
  }

  @Post(':id/advance-queue')
  advanceStatusWithQueue(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.advanceStatusWithQueue(id);
  }
}
