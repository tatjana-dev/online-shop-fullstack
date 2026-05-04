import { Component, inject } from '@angular/core';
import { CartStore } from '../../services/cart-store';
import { AuthService } from '../../services/auth-service';
import { OrderService } from '../../services/order-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { OrderItem} from '../../components/order-item/order-item';
import { PriceSummary} from '../../components/price-summary/price-summary';
import { OrderModel} from '../../models/order-model';
import { ShippingAddress} from '../../models/shipping-address';
import { UserStore } from '../../services/user-store';

@Component({
  selector: 'app-check-out-page',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatButtonModule, OrderItem, PriceSummary],
  templateUrl: './check-out-page.html',
  styleUrl: './check-out-page.css',
})
export class CheckOutPage {
  //Order Items
  cartStore = inject(CartStore);
  //UserDaten
  authService = inject(AuthService);
  userStore = inject(UserStore);
  orderService = inject(OrderService);
  router = inject(Router);

  user = this.userStore.currentUser();
  orderError = '';
  submitted = false;

  checkoutForm = new FormGroup({
    firstName: new FormControl(this.user?.firstName ?? '', [Validators.required]),
    lastName: new FormControl(this.user?.lastName ?? '', [Validators.required]),
    email: new FormControl(this.user?.email ?? '', [Validators.required, Validators.email]),
    street: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    zipCode: new FormControl('', [Validators.required]),
    country: new FormControl('', [Validators.required]),
    paymentMethod: new FormControl('', [Validators.required]),
  })

  get street() {
    return this.checkoutForm.controls.street;
  }

  get city() {
    return this.checkoutForm.controls.city;
  }

  get zipCode() {
    return this.checkoutForm.controls.zipCode;
  }

  get country() {
    return this.checkoutForm.controls.country;
  }

  get paymentMethod() {
    return this.checkoutForm.controls.paymentMethod;
  }

  onPlaceOrder(): void {
    this.submitted = true;
    this.orderError = '';
    const currentUser = this.userStore.currentUser();

    if(this.checkoutForm.invalid) {
      this.orderError = 'Please complete all required fields.';
      return;
    }

    if(!currentUser) {
      this.orderError = 'You must be logged in to place an order.';
      return;
    }

    if(this.cartStore.cartItems().length === 0){
      this.orderError = 'Your cart is empty.';
      return;
    }

    const shippingAddress: ShippingAddress = {
      street: this.street.value!,
      city: this.city.value!,
      zipCode: this.zipCode.value!,
      country: this.country.value!,
    }

    const order: OrderModel = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      customer: currentUser,
      shippingAddress: shippingAddress,
      paymentMethod: this.paymentMethod.value!,
      items: this.cartStore.cartItems(),
      totalAmount: this.cartStore.totalPrice()
    }

    try {
      this.orderService.placeOrder(order)
      this.cartStore.clearCart()
      void this.router.navigate(['/order-success'])
    } catch (error) {
      if (error instanceof Error) {
        this.orderError = error.message;
      } else {
        this.orderError = "Order could not be placed.";
      }
    }
  }
}
