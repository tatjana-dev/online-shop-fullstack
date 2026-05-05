import { Component, computed, inject } from '@angular/core';
import { OrderService } from '../../services/order-service';
import { OrderItemDisplay} from '../../components/order-item-display/order-item-display';
import { PriceSummary} from '../../components/price-summary/price-summary';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-order-success-page',
  imports: [OrderItemDisplay, PriceSummary, DatePipe],
  templateUrl: './order-success-page.html',
  styleUrl: './order-success-page.css',
})
export class OrderSuccessPage {
  orderService = inject(OrderService);

  orderResponse = this.orderService.orderResponse;

  orderItemDisplayItems = computed(() =>
    this.orderResponse()?.items.map((item) => ({
      productId: item.productId,
      productName: item.productName,
      price: item.unitPrice,
      quantity: item.quantity,
      thumbnail: item.thumbnail,
      lineTotal: item.lineTotal,
    })) ?? []
  );

  totalItems = computed(() =>
    this.orderResponse()?.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    ) ?? 0
  );
}
