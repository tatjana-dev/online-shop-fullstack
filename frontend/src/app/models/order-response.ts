import { ShippingAddress } from './shipping-address';

export interface OrderResponse {
  id: number;
  status: string;
  createdAt: string;
  totalPrice: number;
  items: OrderItemResponse[],
  shippingAddress: ShippingAddress,
  paymentMethod: string
}

export interface OrderItemResponse {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  thumbnail: string;
}
