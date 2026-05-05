export interface CreateOrderResponse {
  id: number;
  status: string;
  createdAt: Date;
  totalPrice: number;
  items: OrderItemResponse[]
}

export interface OrderItemResponse {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  thumbnail: string;
}
