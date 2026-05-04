import { Component, computed, input } from '@angular/core';
import { CartItem } from '../../models/cart-item';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-order-item',
  imports: [CurrencyPipe],
  templateUrl: './order-item.html',
  styleUrl: './order-item.css',
})
export class OrderItem {
  item = input.required<CartItem>();
  totalPrice = computed(() => this.item().price * this.item().quantity);
}
