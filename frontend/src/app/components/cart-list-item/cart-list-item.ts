import { Component, computed, input, output } from '@angular/core';
import { CartItem } from '../../models/cart-item';
import { QuantitySelector } from '../quantity-selector/quantity-selector';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-cart-list-item',
  imports: [ QuantitySelector, MatIconModule, MatButtonModule],
  templateUrl: './cart-list-item.html',
  styleUrl: './cart-list-item.css',
})
export class CartListItem {
  cartItem = input.required<CartItem>();

  itemTotal = computed(() => this.cartItem().quantity * this.cartItem().price);

  increaseQuantity = output<number>();
  decreaseQuantity = output<number>();
  removeItem = output<number>();

  onIncreaseQuantity() {
    this.increaseQuantity.emit(this.cartItem().productId);
  }

  onDecreaseQuantity() {
    this.decreaseQuantity.emit(this.cartItem().productId);
  }

  onRemoveItem() {
    this.removeItem.emit(this.cartItem().productId);
  }
}
