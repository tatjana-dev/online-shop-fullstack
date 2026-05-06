import { Component, computed, inject, Signal, signal } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { ActivatedRoute} from "@angular/router";
import { ProductModel } from '../../models/product-model';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatDivider } from '@angular/material/divider';
import { Breadcrumbs } from '../../components/breadcrumbs/breadcrumbs';
import { CartStore } from '../../services/cart-store';
import { QuantitySelector } from '../../components/quantity-selector/quantity-selector';

@Component({
  selector: 'app-detail',
  imports: [
    CapitalizePipe,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatChipsModule,
    MatDivider,
    Breadcrumbs,
    QuantitySelector,
  ],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.css',
})
export class ProductDetailPage {
  private productService = inject(ProductService);
  route: ActivatedRoute = inject(ActivatedRoute);
  cartStore = inject(CartStore);
  productId: number;
  product = signal<ProductModel | undefined>(undefined);
  productQuantity = signal<number>(1);

  loadingError = signal('');

  hasDiscount: Signal<boolean> = computed(() => {
    const product = this.product();
    return product !== undefined && product.discountPercentage > 0;
  });

  nonReducedPrice: Signal<number | undefined> = computed(() => {
    const product = this.product();

    if (!product || product.discountPercentage <= 0) {
      return undefined;
    }

    return Number((product.price / (1 - product.discountPercentage / 100)).toFixed(2));
  });

  constructor() {
    this.productId = Number(this.route.snapshot.params['id']);
  }

  ngOnInit(): void {
    this.productService.getProductById(this.productId).subscribe({
      next: (response) => {
        this.product.set(response);
      },
      error: (error) => {
        console.error('Fehler beim Laden: ', error);
        this.loadingError.set('Products could not be loaded.')
      },
    });
  }

  increaseQuantity() {
    this.productQuantity.update((value) => value + 1);
  }

  decreaseQuantity() {
    this.productQuantity.update((value) => value - 1);
  }

  addToCart(product: ProductModel, quantity: number) {
    this.cartStore.addToCart(product, quantity);
  }
}
