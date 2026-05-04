import { computed, inject, Injectable, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { BreadcrumbItem } from '../models/breadcrumb-item';

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbService {
  private router = inject(Router);
  currentUrl = signal(this.router.url);

  category = signal<string | null>(null);
  productTitle = signal<string | null>(null);
  breadcrumbs = computed(() => this.createBreadcrumbs())

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.currentUrl.set(this.router.url);
    });
  }

  private createBreadcrumbs(): BreadcrumbItem[] {
    const url = this.currentUrl();

    if (url === '/') {
      return [{ label: 'Home', url: '/' }];
    }

    if (url.startsWith('/productList/')) {
      const categoryName = url.split('/')[2];

      return [
        { label: 'Home', url: '/' },
        { label: categoryName, url: url },
      ];
    }

    if (url.startsWith('/product/')) {
      if (this.category() && this.productTitle()) {
        return [
          { label: 'Home', url: '/' },
          { label: this.category()!, url: `/productList/${this.category()}` },
          { label: this.productTitle()!, url: url },
        ];
      }

      return [
        { label: 'Home', url: '/' },
        { label: 'Product', url: url },
      ];
    }
    return [];
  }
}
