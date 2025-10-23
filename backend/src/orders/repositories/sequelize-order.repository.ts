import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { CreateOrderDto } from '../dto/create-order.dto';
import { Op } from 'sequelize';
import { IOrderRepository } from '../interfaces/order.repository';
import { OrderStatus } from '../interfaces/order.domain';

@Injectable()
export class SequelizeOrderRepository implements IOrderRepository {
  constructor(
    @InjectModel(Order)
    private readonly orderModel: typeof Order,
    @InjectModel(OrderItem)
    private readonly orderItemModel: typeof OrderItem,
  ) {}

  async findActiveOrders(): Promise<Order[]> {
    return this.orderModel.findAll({
      where: {
        status: {
          [Op.ne]: 'delivered',
        },
      },
      include: [
        {
          model: this.orderItemModel,
          as: 'items',
        },
      ],
      attributes: {
        exclude: ['deletedAt'],
      },
      order: [['createdAt', 'DESC']],
    });
  }

  async findById(id: number): Promise<Order | null> {
    return this.orderModel.findByPk(id, {
      include: [{ model: this.orderItemModel, as: 'items' }],
    });
  }

  async createOrder(data: CreateOrderDto, total: number): Promise<Order> {
    const { clientName, items } = data;

    const order = await this.orderModel.sequelize?.transaction(async (t) => {
      const newOrder = await this.orderModel.create(
        {
          clientName,
          total,
          status: 'initiated',
        },
        { transaction: t },
      );

      const orderItems = items.map((item) => ({
        ...item,
        orderId: newOrder.id,
      }));

      await this.orderItemModel.bulkCreate(orderItems, { transaction: t });

      return newOrder;
    });

    if (!order) {
      throw new NotFoundException('Error creating order');
    }

    const createdOrder = await this.findById(order.id);
    if (!createdOrder) {
      throw new NotFoundException('Error retrieving created order');
    }
    return createdOrder;
  }
  async updateStatus(id: number, newStatus: OrderStatus): Promise<Order> {
    const [affectedCount, affectedRows] = await this.orderModel.update(
      { status: newStatus },
      { where: { id }, returning: true },
    );

    if (affectedCount === 0) {
      throw new NotFoundException(`Order with ID ${id} not found.`);
    }
    return affectedRows[0];
  }

  async deleteOrder(id: number): Promise<boolean> {
    const result = await this.orderModel.destroy({ where: { id } });
    return result > 0;
  }
}
