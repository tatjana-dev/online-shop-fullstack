import { Component, computed, input } from '@angular/core';
import { CartItem } from '../../models/cart-item';
import { CurrencyPipe } from '@angular/common';
import { OrderItemDisplayModel } from '../../models/order-item-display-model';

@Component({
  selector: 'app-order-item-display',
  imports: [CurrencyPipe],
  templateUrl: './order-item-display.html',
  styleUrl: './order-item.css',
})
export class OrderItemDisplay {
  item = input.required<OrderItemDisplayModel>();
  totalPrice = computed(() => this.item().price * this.item().quantity);
}
