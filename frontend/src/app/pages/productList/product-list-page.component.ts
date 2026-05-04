import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute} from "@angular/router";
import { ProductCard } from '../../components/product-card/product-card';
import { ProductModel } from '../../models/product-model';
import { ProductService } from '../../services/product-service';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';
import { Breadcrumbs } from '../../components/breadcrumbs/breadcrumbs';
import { CartStore } from '../../services/cart-store';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, CapitalizePipe, Breadcrumbs],
  templateUrl: './product-list-page.component.html',
  styleUrl: './product-list-page.component.css',
})
export class ProductListPage {
  private productService = inject(ProductService);
  cartStore = inject(CartStore)
  route: ActivatedRoute = inject(ActivatedRoute);
  categoryName: string;
  products = signal<ProductModel[]>([]);
  numberOfProducts = signal<number>(0);

  loadingError = signal('');

  constructor() {
    this.categoryName = String(this.route.snapshot.params['categoryName']);
  }

  ngOnInit() {
    this.productService.getAllProductsByCategory(this.categoryName).subscribe({
      next: (response) => {
        this.numberOfProducts.set(response.total);
        this.products.set(response.products);
      },
      error: (err) => {
        console.error('Fehler beim Laden', err);
        this.loadingError.set('Products could not be loaded.')
      },
    });
  }

  handleAddToCart(product: ProductModel) {
    this.cartStore.addToCart(product, 1)
  }
}
