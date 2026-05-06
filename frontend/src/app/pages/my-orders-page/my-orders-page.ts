import { Component, computed, inject, signal } from '@angular/core';
import { OrderService } from '../../services/order-service';
import { OrderResponse } from '../../models/order-response';
import { ApiErrorResponse } from '../../models/api-error-response';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { OrderItemDisplay } from '../../components/order-item-display/order-item-display';
import { OrderItemDisplayModel } from '../../models/order-item-display-model';

@Component({
  selector: 'app-my-orders-page',
  imports: [CurrencyPipe, DatePipe, OrderItemDisplay],
  templateUrl: './my-orders-page.html',
  styleUrl: './my-orders-page.css',
})
export class MyOrdersPage {
  orderService: OrderService = inject(OrderService);
  orders = signal<OrderResponse[]>([]);

  ngOnInit() {
    this.orderService.getMyOrders().subscribe({
      next: (data) => {
        this.orders.set(data);
      },
      error: (error) => {
        const apiError = error.error as ApiErrorResponse;
        console.error(apiError);
      },
    });
  }

  mapOrderItems(order: OrderResponse): OrderItemDisplayModel[] {
    return order.items.map((item) => ({
      productId: item.productId,
      productName: item.productName,
      price: item.unitPrice,
      quantity: item.quantity,
      thumbnail: item.thumbnail,
      lineTotal: item.lineTotal,
    }));
  }

  formatPaymentMethod(paymentMethod: string): string {
    switch (paymentMethod) {
      case 'creditCard':
        return 'Credit Card';
      case 'paypal':
        return 'PayPal';
      case 'invoice':
        return 'Invoice';
      default:
        return paymentMethod;
    }
  }
}
