import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardContent, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-price-summary',
  imports: [CurrencyPipe, MatButton, MatCard, MatCardActions, MatCardContent, MatCardTitle],
  templateUrl: './price-summary.html',
  styleUrl: './price-summary.css',
})
export class PriceSummary {
  buttonLabel = input<string>();
  itemTotal = input.required<number>();
  totalPrice = input.required<number>();

  buttonClick = output<void>();

  onButtonClick(){
    this.buttonClick.emit();
  }
}
