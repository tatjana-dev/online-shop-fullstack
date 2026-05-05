import { inject, Injectable, signal } from '@angular/core';
import { OrderModel } from '../models/order-model';
import { HttpClient } from '@angular/common/http';
import { CreateOrderRequest } from '../models/create-order-request';
import { Observable } from 'rxjs';
import { CreateOrderResponse } from '../models/create-order-response';

@Injectable({
  providedIn: 'root',
})
export class OrderService {

  private http: HttpClient = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/orders';

  private readonly _orderResponse = signal<CreateOrderResponse | null>(null);
  readonly orderResponse = this._orderResponse.asReadonly();

  /*
  private readonly _lastOrder = signal<OrderModel | null>(null);
  readonly lastOrder = this._lastOrder.asReadonly();

  placeOrder(order: OrderModel) {
    this._lastOrder.set(order);
  }

  clearLastOrder(): void {
    this._lastOrder.set(null);
  }

   */

  placeOrder(orderData: CreateOrderRequest): Observable<CreateOrderResponse> {
    return this.http.post<CreateOrderResponse>(`${this.baseUrl}`, orderData);
  }

  setOrderResponse(response: CreateOrderResponse): void {
    this._orderResponse.set(response);
  }
}
