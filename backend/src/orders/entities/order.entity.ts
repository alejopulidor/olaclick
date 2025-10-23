import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  HasMany,
} from 'sequelize-typescript';
import { OrderItem } from './order-item.entity';
import { OrderStatus } from '../interfaces/order.domain';

@Table({
  tableName: 'orders',
  timestamps: true,
  paranoid: true,
  indexes: [
    {
      fields: ['status'],
    },
  ],
})
export class Order extends Model<Order, Partial<Order>> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
    field: 'client_name',
    comment: 'Name of the client who placed the order.',
  })
  declare clientName: string;

  @Column({
    type: DataType.ENUM('initiated', 'sent', 'delivered'),
    allowNull: false,
    defaultValue: 'initiated',
  })
  declare status: OrderStatus;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
    comment:
      'Total amount of the order (sum of unitPrice * quantity of the items).',
  })
  declare total: number;

  @HasMany(() => OrderItem, 'orderId')
  items: OrderItem[];

  @CreatedAt
  @Column({
    field: 'created_at',
  })
  declare createdAt: Date;

  @UpdatedAt
  @Column({
    field: 'updated_at',
  })
  declare updatedAt: Date;

  @DeletedAt
  @Column({
    field: 'deleted_at',
  })
  declare deletedAt: Date;

  public static associate(): void {
    Order.hasMany(OrderItem, {
      as: 'items',
      foreignKey: 'orderId',
      onDelete: 'CASCADE',
    });
  }
}
