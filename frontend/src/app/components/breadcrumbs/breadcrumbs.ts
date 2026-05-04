import { Component, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';
import { BreadcrumbService} from '../../services/breadcrumb-service';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink, CapitalizePipe],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css',
})
export class Breadcrumbs {

  breadcrumbService = inject(BreadcrumbService);
  category = input<string | null>(null);
  productTitle = input<string | null>(null);

  breadcrumbs = this.breadcrumbService.breadcrumbs;

  constructor(
  ) {
    effect(() => {
      this.breadcrumbService.category.set(this.category())
      this.breadcrumbService.productTitle.set(this.productTitle())
    });
  }

}
