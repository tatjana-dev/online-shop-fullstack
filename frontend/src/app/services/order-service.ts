import { Injectable, signal } from '@angular/core';
import { OrderModel } from '../models/order-model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly _lastOrder = signal<OrderModel | null>(null);
  readonly lastOrder = this._lastOrder.asReadonly();

  placeOrder(order: OrderModel) {
    this._lastOrder.set(order);
  }

  clearLastOrder(): void {
    this._lastOrder.set(null);
  }
}
