import { Component, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardImage, MatCardTitle, MatCardSubtitle, MatCardContent } from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import { ProductModel } from '../../models/product-model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardImage,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<ProductModel>();
  addToCart = output<ProductModel>();

  onAddToCart(event: MouseEvent) {
    event.stopPropagation();
    this.addToCart.emit(this.product())
  }
}
