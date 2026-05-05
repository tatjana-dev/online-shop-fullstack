import { Component, computed, inject } from '@angular/core';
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
import { OrderItemDisplay } from '../../components/order-item-display/order-item-display';
import { PriceSummary } from '../../components/price-summary/price-summary';
import { ShippingAddress } from '../../models/shipping-address';
import { UserStore } from '../../services/user-store';
import { CreateOrderItemRequest, CreateOrderRequest } from '../../models/create-order-request';
import { ApiErrorResponse } from '../../models/api-error-response';
import { OrderItemDisplayModel } from '../../models/order-item-display-model';

@Component({
  selector: 'app-check-out-page',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatButtonModule, PriceSummary, OrderItemDisplay],
  templateUrl: './check-out-page.html',
  styleUrl: './check-out-page.css'
})
export class CheckOutPage {
  //Order Items
  cartStore = inject(CartStore);
  userStore = inject(UserStore);
  orderService = inject(OrderService);
  router = inject(Router);

  user = this.userStore.currentUser();
  orderError = '';
  submitted = false;

  orderItemDisplayItems = computed<OrderItemDisplayModel[]>(() =>
  this.cartStore.cartItems().map((item)=> ({
    productId: item.productId,
    productName: item.productName,
    price: item.price,
    quantity: item.quantity,
    thumbnail: item.thumbnail,
    lineTotal: item.price * item.quantity,
  }))
  );

  checkoutForm = new FormGroup({
    firstName: new FormControl(this.user?.firstName ?? '', [Validators.required]),
    lastName: new FormControl(this.user?.lastName ?? '', [Validators.required]),
    email: new FormControl(this.user?.email ?? '', [Validators.required, Validators.email]),
    street: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    zipCode: new FormControl('', [Validators.required]),
    country: new FormControl('', [Validators.required]),
    paymentMethod: new FormControl('', [Validators.required])
  });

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

    if (this.checkoutForm.invalid) {
      this.orderError = 'Please complete all required fields.';
      return;
    }

    if (!currentUser) {
      this.orderError = 'You must be logged in to place an order.';
      return;
    }

    if (this.cartStore.cartItems().length === 0) {
      this.orderError = 'Your cart is empty.';
      return;
    }

    const shippingAddress: ShippingAddress = {
      shippingStreet: this.street.value!,
      shippingCity: this.city.value!,
      shippingZipCode: this.zipCode.value!,
      shippingCountry: this.country.value!,
    }

    const cartItems = this.cartStore.cartItems();

    let orderItemRequests: CreateOrderItemRequest[] = [];

    cartItems.forEach(item => {
      const cartItemRequest: CreateOrderItemRequest = {
        productId: item.productId,
        quantity: item.quantity
      };
      orderItemRequests.push(cartItemRequest);
    });

    const orderRequest: CreateOrderRequest = {
      items: orderItemRequests,
      shippingAddress: shippingAddress,
      paymentMethod: this.paymentMethod.value!,
    };


    this.orderService.placeOrder(orderRequest).subscribe({
        next: (response) => {
          this.orderService.setOrderResponse(response);
          this.cartStore.clearCart();
          void this.router.navigate(['/order-success']);
        },
        error: error => {
          const apiError = error.error as ApiErrorResponse;

          if (apiError.errors?.length) {
            this.orderError = apiError.errors.join(' ');
            return;
          }

          this.orderError = error.message ?? 'Order could not be placed';
        }
      })
}
}
