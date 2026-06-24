import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('users/:userId/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Param('userId') userId: string) {
    return this.ordersService.findAll(userId);
  }

  @Get(':orderId')
  findOne(@Param('userId') userId: string, @Param('orderId') orderId: string) {
    return this.ordersService.findOne(userId, orderId);
  }

  @Post()
  create(@Param('userId') userId: string, @Body() order: Record<string, unknown>) {
    return this.ordersService.create(userId, order);
  }

  @Patch(':orderId')
  update(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
    @Body() order: Record<string, unknown>,
  ) {
    return this.ordersService.update(userId, orderId, order);
  }

  @Delete(':orderId')
  remove(@Param('userId') userId: string, @Param('orderId') orderId: string) {
    return this.ordersService.remove(userId, orderId);
  }
}
