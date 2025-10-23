import {
  IsString,
  IsNumber,
  IsInt,
  IsNotEmpty,
  IsArray,
  ValidateNested,
  Min,
  ArrayNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderItemDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Product description' })
  description: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 2 })
  quantity: number;

  @IsNotEmpty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @ApiProperty({ example: 19.99 })
  unitPrice: number;
}

export class CreateOrderDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'John Doe' })
  clientName: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  @ArrayNotEmpty()
  @ApiProperty({ type: [CreateOrderItemDto] })
  items: CreateOrderItemDto[];
}
