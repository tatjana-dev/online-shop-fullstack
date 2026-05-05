import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { CategoryCard } from '../../models/category-card';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, RouterLink, CapitalizePipe],
  templateUrl: './category-card.component.html',
  styleUrl: './category-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryCardComponent {
  productCategory = input.required<CategoryCard>();
}
