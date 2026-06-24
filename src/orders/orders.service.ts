import { Injectable, NotFoundException } from '@nestjs/common';

type Order = {
  id: string;
  userId: string;
  product: string;
  quantity: number;
  status: string;
};

@Injectable()
export class OrdersService {
  private orders: Order[] = [
    {
      id: '1',
      userId: '1',
      product: 'Laptop',
      quantity: 1,
      status: 'pending',
    },
    {
      id: '2',
      userId: '1',
      product: 'Keyboard',
      quantity: 2,
      status: 'delivered',
    },
  ];

  findAll(userId: string) {
    return this.orders.filter((order) => order.userId === userId);
  }

  findOne(userId: string, orderId: string) {
    const order = this.orders.find((item) => item.userId === userId && item.id === orderId);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  create(userId: string, orderData: Record<string, unknown>) {
    const order: Order = {
      id: Date.now().toString(),
      userId,
      product: String(orderData.product ?? 'Unknown product'),
      quantity: Number(orderData.quantity ?? 1),
      status: String(orderData.status ?? 'pending'),
    };

    this.orders.push(order);
    return order;
  }

  update(userId: string, orderId: string, orderData: Record<string, unknown>) {
    const order = this.findOne(userId, orderId);

    Object.assign(order, {
      product: orderData.product === undefined ? order.product : String(orderData.product),
      quantity: orderData.quantity === undefined ? order.quantity : Number(orderData.quantity),
      status: orderData.status === undefined ? order.status : String(orderData.status),
    });

    return order;
  }

  remove(userId: string, orderId: string) {
    const order = this.findOne(userId, orderId);

    this.orders = this.orders.filter((item) => item !== order);

    return {
      message: 'Order deleted successfully',
      order,
    };
  }
}
