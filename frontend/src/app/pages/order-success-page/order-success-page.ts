import { Component, computed, inject } from '@angular/core';
import { OrderService } from '../../services/order-service';
import { OrderItem} from '../../components/order-item/order-item';
import { PriceSummary} from '../../components/price-summary/price-summary';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-order-success-page',
  imports: [OrderItem, PriceSummary, DatePipe],
  templateUrl: './order-success-page.html',
  styleUrl: './order-success-page.css',
})
export class OrderSuccessPage {
  orderService = inject(OrderService);

  order = this.orderService.lastOrder;

  totalItems = computed(() =>
    this.order()?.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    ) ?? 0
  );
}
