import {
  Table,
  Column,
  Model,
  DataType,
  BelongsTo,
  ForeignKey,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { Order } from './order.entity';

@Table({
  tableName: 'order_items',
  timestamps: true,
  paranoid: false,
})
export class OrderItem extends Model<OrderItem, Partial<OrderItem>> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => Order)
  @Column({
    type: DataType.INTEGER,
    field: 'order_id',
    allowNull: false,
  })
  declare orderId: number;

  @BelongsTo(() => Order, 'orderId')
  order: Order;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    comment: 'Description of the product (e.g., Ceviche, Chicha morada).',
  })
  declare description: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantity: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
    field: 'unit_price',
  })
  declare unitPrice: number;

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

  public static associate(): void {
    OrderItem.belongsTo(Order, {
      foreignKey: 'orderId',
    });
  }
}
