import { Component, computed, inject, input, output, Signal, signal } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-quantity-selector',
  imports: [MatIconModule, MatIconButton],
  templateUrl: './quantity-selector.html',
  styleUrl: './quantity-selector.css',
})
export class QuantitySelector {

  productQuantity = input.required<number>();
  minQuantity = input<number>(1)
  maxQuantity = input<number>();

  increment = output<void>();
  decrement = output<void>();

  plusDisabled: Signal<boolean> = computed(() => {
    const max = this.maxQuantity();
    return max !== undefined && this.productQuantity() >= max;
  });

  minusDisabled: Signal<boolean> = computed(() => {
    return this.productQuantity() <= this.minQuantity();
  });

  onIncreaseQuantity() {
    this.increment.emit()
  }

  onDecreaseQuantity() {
    this.decrement.emit()
  }
}
