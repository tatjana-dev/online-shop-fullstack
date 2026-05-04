import { computed, Injectable, signal } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { ProductModel } from '../models/product-model';

@Injectable({
  providedIn: 'root'
})
export class CartStore {
  private readonly _cartItems = signal<CartItem[]>([]);
  readonly cartItems = this._cartItems.asReadonly()

  totalItems = computed(() => {
    let totalItems: number = 0;

    for (let item of this._cartItems()) {
      totalItems += item.quantity;
    }
    return totalItems;
  });

  totalPrice = computed(() => {
    let totalPrice: number = 0;
    for (let item of this._cartItems()) {
      totalPrice += (item.quantity * item.price);
    }
    return totalPrice;
  });

  constructor() {
    const storedCart = localStorage.getItem('cart')

    if (storedCart){
      this._cartItems.set(JSON.parse(storedCart));
    }
  }
  addToCart(product: ProductModel, quantity: number) {

    this._cartItems.update(currentItems => {
      let itemExists = false;

      const updatedItems = currentItems.map(item => {
        if (item.productId === product.id) {
          itemExists = true;

          return {
            ...item,
            quantity: item.quantity + quantity
          };
        }
        return item;
      });

      if (!itemExists) {
        updatedItems.push({
          productId: product.id,
          productName: product.title,
          price: product.price,
          quantity: quantity,
          thumbnail: product.thumbnail
        });
      }
      return updatedItems;
    });
    this.saveCart();
  }

  //Für Plus-/Minus- Buttons im Quantity-Selektor
  increaseQuantity(productId: number) {
    this._cartItems.update(currentItems => {
      const updatedItems = currentItems.map(item =>
      {
        if (item.productId === productId){
          return {
            ...item,
            quantity: item.quantity + 1
          }
        }
        return item
      })
      return updatedItems;
    })
    this.saveCart();
  }
  decreaseQuantity(productId: number) {
    this._cartItems.update(currentItems => {
      const updatedItems = currentItems.flatMap(item =>
      {
        if (item.productId !== productId){
          return item
        }

        if (item.quantity > 1){
          return {
            ...item,
            quantity: item.quantity - 1
          }
        }
        return []
      })
      return updatedItems;
    })
    this.saveCart();
  }

  removeFromCart(productId: number) {
    this._cartItems.update(items =>
      items.filter(item => item.productId !== productId)
    )
    this.saveCart();
  }

  clearCart() {
    this._cartItems.set([])
    localStorage.removeItem('cart')
  }

  private saveCart(){
    localStorage.setItem('cart', JSON.stringify(this._cartItems()));
  }
}
