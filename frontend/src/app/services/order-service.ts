import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CreateOrderRequest } from '../models/create-order-request';
import { Observable } from 'rxjs';
import { OrderResponse } from '../models/order-response';

@Injectable({
  providedIn: 'root',
})
export class OrderService {

  private http: HttpClient = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/orders';

  private readonly _orderResponse = signal<OrderResponse | null>(null);
  readonly orderResponse = this._orderResponse.asReadonly();

  placeOrder(orderData: CreateOrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(`${this.baseUrl}`, orderData);
  }

  setOrderResponse(response: OrderResponse): void {
    this._orderResponse.set(response);
  }

  getMyOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.baseUrl}/my`);
  }
}
