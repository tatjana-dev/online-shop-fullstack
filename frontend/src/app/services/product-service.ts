import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { ProductCategory } from '../models/product-category';
import { ProductModel } from '../models/product-model';
import { CategoryCard } from '../models/category-card';

export interface ProductsResponse {
  products: ProductModel[];
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private httpClient: HttpClient = inject(HttpClient);
  //private baseUrl = 'https://dummyjson.com/products';

  private readonly baseUrl = 'http://localhost:8080/api/products';

  getAllCategories(): Observable<ProductCategory[]> {
    return this.httpClient.get<ProductCategory[]>(`${this.baseUrl}/categories`);
  }

  getAllProductsByCategory(categoryName: string): Observable<ProductsResponse> {
    return this.httpClient.get<ProductsResponse>(`${this.baseUrl}/category/${categoryName}`);
  }

  getProductById(id: number): Observable<ProductModel> {
    return this.httpClient.get<ProductModel>(`${this.baseUrl}/${id}`);
  }

  getCategoriesWithImages(): Observable<CategoryCard[]> {
    return this.getAllCategories().pipe(
      switchMap((categories) => {
        const categoryRequests = categories.map((category) =>
          this.httpClient
            .get<ProductsResponse>(
              `${this.baseUrl}/category/${category.slug}?limit=1&select=thumbnail`,
            )
            .pipe(
              map(
                (response): CategoryCard => ({
                  name: category.name,
                  slug: category.slug,
                  imageUrl: response.products[0]?.thumbnail ?? '',
                }),
              ),
            ),
        );
        return forkJoin(categoryRequests);
      }),
    );
  }
}
