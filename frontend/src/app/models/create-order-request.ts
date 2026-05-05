import { ShippingAddress } from './shipping-address';

export interface CreateOrderRequest {
  items: CreateOrderItemRequest[]
  shippingAddress: ShippingAddress
  paymentMethod: string
}

export interface CreateOrderItemRequest {
  productId: number;
  quantity: number;
}


