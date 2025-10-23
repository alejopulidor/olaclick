import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';
import { ORDER_REPOSITORY_TOKEN, OrderStatus } from './interfaces/order.domain';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { BadRequestException, NotFoundException } from '@nestjs/common';

const mockOrderRepository = {
  createOrder: jest.fn(
    (dto): Promise<Order> =>
      Promise.resolve({ id: 1, ...dto, status: 'initiated' }),
  ),
  findById: jest.fn(),
  findActiveOrders: jest.fn(),
  updateStatus: jest.fn(),
  deleteOrder: jest.fn(),
};

const mockCacheManager = {
  get: jest.fn(),
  set: jest.fn(),
  del: jest.fn(),
};

const createOrderDto = {
  clientName: 'Ana López',
  items: [
    { description: 'Ceviche', quantity: 2, unitPrice: 50 },
    { description: 'Chicha morada', quantity: 1, unitPrice: 10 },
  ],
};

const mockOrder = (status: OrderStatus, id = 1) => ({
  get: jest.fn((key) => {
    if (key === 'status') return status;
    if (key === 'id') return id;
    return {
      id,
      clientName: 'Test Client',
      status,
      total: 110,
    };
  }),
  // Propiedad 'status' accesible directamente para la respuesta final simulada
  status: status,
});

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: ORDER_REPOSITORY_TOKEN,
          useValue: mockOrderRepository,
        },
        {
          provide: CACHE_MANAGER,
          useValue: mockCacheManager,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should calculate the total, create the order, and clear the cache', async () => {
      const result = await service.create(createOrderDto);
      expect(mockOrderRepository.createOrder).toHaveBeenCalledWith(
        createOrderDto,
        110,
      );

      expect(mockCacheManager.del).toHaveBeenCalledWith('active_orders');

      expect(result.status).toEqual('initiated');
      expect(result.id).toEqual(1);
    });
  });

  describe('findAllActive', () => {
    const activeOrders = [mockOrder('sent'), mockOrder('initiated')];

    it('should return orders from cache (Cache Hit)', async () => {
      mockCacheManager.get.mockResolvedValue(activeOrders);

      const result = await service.findAllActive();

      expect(mockCacheManager.get).toHaveBeenCalled();
      expect(mockOrderRepository.findActiveOrders).not.toHaveBeenCalled();
      expect(result).toEqual(activeOrders);
    });

    it('should return orders from the database and store them in cache (Cache Miss)', async () => {
      mockCacheManager.get.mockResolvedValue(null);
      mockOrderRepository.findActiveOrders.mockResolvedValue(activeOrders);

      const result = await service.findAllActive();

      expect(mockCacheManager.get).toHaveBeenCalled();
      expect(mockOrderRepository.findActiveOrders).toHaveBeenCalled();
      expect(mockCacheManager.set).toHaveBeenCalledWith(
        'active_orders',
        activeOrders,
        30000,
      );
      expect(result).toEqual(activeOrders);
    });
  });

  describe('advanceStatus', () => {
    const orderId = 1;

    it('should advance from initiated to sent', async () => {
      mockOrderRepository.findById.mockResolvedValue(
        mockOrder('initiated', orderId),
      );
      const updatedOrder = mockOrder('sent', orderId);
      mockOrderRepository.updateStatus.mockResolvedValue(updatedOrder);

      const result = await service.advanceStatus(orderId);

      expect(mockOrderRepository.updateStatus).toHaveBeenCalledWith(
        orderId,
        'sent',
      );
      expect(mockCacheManager.del).toHaveBeenCalledWith('active_orders');
      expect(mockOrderRepository.deleteOrder).not.toHaveBeenCalled();
      expect(result.status).toEqual('sent');
    });

    it('should advance from sent to delivered and remove the order/cache', async () => {
      mockOrderRepository.findById.mockResolvedValue(
        mockOrder('sent', orderId),
      );

      const result = await service.advanceStatus(orderId);

      expect(mockOrderRepository.deleteOrder).toHaveBeenCalledWith(orderId);
      expect(mockOrderRepository.updateStatus).not.toHaveBeenCalled();

      expect(mockCacheManager.del).toHaveBeenCalledWith('active_orders');

      expect(result.status).toEqual('delivered');
    });

    it('should throw NotFoundException if the order does not exist', async () => {
      mockOrderRepository.findById.mockResolvedValue(null);

      await expect(service.advanceStatus(999)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if the order is already delivered', async () => {
      mockOrderRepository.findById.mockResolvedValue(
        mockOrder('delivered', orderId),
      );

      await expect(service.advanceStatus(orderId)).rejects.toThrow(
        BadRequestException,
      );
      expect(mockOrderRepository.deleteOrder).not.toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return the order if found', async () => {
      const foundOrder = mockOrder('initiated', 1);
      mockOrderRepository.findById.mockResolvedValue(foundOrder);

      const result = await service.findOne(1);

      expect(mockOrderRepository.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(foundOrder);
    });

    it('should throw NotFoundException if the order does not exist', async () => {
      mockOrderRepository.findById.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });
});
