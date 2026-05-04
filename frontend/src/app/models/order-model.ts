import { UserModel } from './user-model';
import { ShippingAddress } from './shipping-address';
import { CartItem } from './cart-item';

export interface OrderModel {
  id: string;
  createdAt: string;
  customer: UserModel;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  items: CartItem[];
  totalAmount: number;
}
