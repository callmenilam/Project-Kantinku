import {
  IsUUID,
  IsInt,
  Min,
} from 'class-validator';

export class CreateOrderItemDto {
  @IsUUID()
  menuId: string;

  @IsInt()
  @Min(1)
  quantity: number;
}