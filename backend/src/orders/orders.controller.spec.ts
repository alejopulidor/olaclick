// src/orders/orders.controller.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

const mockOrdersService = {
  create: jest.fn(),
  findAllActive: jest.fn(),
  findOne: jest.fn(),
  advanceStatus: jest.fn(),
};

const createOrderDto: CreateOrderDto = {
  clientName: 'Test Client',
  items: [{ description: 'Pizza', quantity: 1, unitPrice: 100 }],
};
const expectedOrder = { id: 1, ...createOrderDto, status: 'initiated' };
const expectedOrdersList = [
  expectedOrder,
  { id: 2, clientName: 'B', status: 'sent' },
];

describe('OrdersController', () => {
  let controller: OrdersController;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        {
          provide: OrdersService,
          useValue: mockOrdersService,
        },
      ],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
    service = module.get<OrdersService>(OrdersService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call ordersService.create with the correct DTO and return the result', async () => {
      mockOrdersService.create.mockResolvedValue(expectedOrder);

      const result = await controller.create(createOrderDto);

      expect(mockOrdersService.create).toHaveBeenCalledWith(createOrderDto);
      expect(result).toEqual(expectedOrder);
    });
  });

  describe('findAll', () => {
    it('should call ordersService.findAllActive and return the list', async () => {
      mockOrdersService.findAllActive.mockResolvedValue(expectedOrdersList);

      const result = await controller.findAll();

      expect(mockOrdersService.findAllActive).toHaveBeenCalled();
      expect(result).toEqual(expectedOrdersList);
    });
  });

  describe('findOne', () => {
    const orderId = 1;

    it('should call ordersService.findOne with the correct ID', async () => {
      mockOrdersService.findOne.mockResolvedValue(expectedOrder);

      const result = await controller.findOne(orderId);

      expect(mockOrdersService.findOne).toHaveBeenCalledWith(orderId);
      expect(result).toEqual(expectedOrder);
    });
  });

  describe('advanceStatus', () => {
    const orderId = 1;
    const nextStatusOrder = { ...expectedOrder, status: 'sent' };

    it('should call ordersService.advanceStatus with the correct ID', async () => {
      mockOrdersService.advanceStatus.mockResolvedValue(nextStatusOrder);

      const result = await controller.advanceStatus(orderId);

      expect(mockOrdersService.advanceStatus).toHaveBeenCalledWith(orderId);
      expect(result).toEqual(nextStatusOrder);
    });
  });
});
