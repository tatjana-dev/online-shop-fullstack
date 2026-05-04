import { Component, inject } from '@angular/core';
import { CartStore } from '../../services/cart-store';
import {MatButtonModule } from '@angular/material/button';
import { CartListItem} from '../cart-list-item/cart-list-item';
import { PriceSummary} from '../price-summary/price-summary';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [
    MatButtonModule,
    CartListItem,
    PriceSummary,
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartStore = inject(CartStore);
  router = inject(Router);

  cartItems = this.cartStore.cartItems;
  totalPrice = this.cartStore.totalPrice;
  totalItems = this.cartStore.totalItems;

  //Event aus CartItem: - button vom quantity-selektor
  handleDecreaseQuantity(productId: number) {
    this.cartStore.decreaseQuantity(productId);
  }

  //Event aus CartItem: + button vom quantity-selektor
  handleIncreaseQuantity(productId: number) {
    this.cartStore.increaseQuantity(productId);
  }

  handleRemoveFromCart(productId: number) {
    this.cartStore.removeFromCart(productId);
  }

  goToCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
