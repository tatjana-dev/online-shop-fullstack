export interface CreateOrderRequest {
  items: CreateOrderItemRequest[]
}

export interface CreateOrderItemRequest {
  productId: number;
  quantity: number;
}
