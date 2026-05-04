import { Component } from '@angular/core';
import { Cart } from '../../components/cart/cart';

@Component({
  selector: 'app-cart-page',
  imports: [Cart],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {}
