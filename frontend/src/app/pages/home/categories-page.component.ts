import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {CategoryCardComponent} from '../../components/category-card/category-card.component';
import {ProductService} from '../../services/product-service';
import { CategoryCard } from '../../models/category-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ CommonModule, CategoryCardComponent ],
  templateUrl: './categories-page.component.html',
  styleUrl: './categories-page.component.css',
})
export class CategoriesPage implements OnInit {
  productCategories = signal<CategoryCard[]>([])
  private productService: ProductService = inject(ProductService);

  loadingError = signal('');

  ngOnInit() {
    this.productService.getCategoriesWithImages().subscribe({
      next: data => {
        this.productCategories.set(data);
      },
      error: err => {
        console.error("Fehler beim Laden", err);
        this.loadingError.set('Products could not be loaded.')
      }
    })
  }

}
