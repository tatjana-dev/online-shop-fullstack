import { Routes } from '@angular/router';
import { CategoriesPage } from './pages/home/categories-page.component';
import { ProductListPage } from './pages/productList/product-list-page.component';
import { ProductDetailPage } from './pages/detail/product-detail-page.component';
import { CartPage } from './pages/cart-page/cart-page';
import { LoginPage } from './pages/auth/login-page/login-page';
import { RegisterPage } from './pages/auth/register-page/register-page';
import { CheckOutPage } from './pages/check-out-page/check-out-page';
import { authGuard } from './guards/auth-guard';
import { OrderSuccessPage } from './pages/order-success-page/order-success-page';
import { MyOrdersPage } from './pages/my-orders-page/my-orders-page';

export const routes: Routes = [
  {
    path: '',
    component: CategoriesPage,
    title: 'Home',
    data: { breadcrumb: 'Home' },
  },
  {
    path: 'productList/:categoryName',
    component: ProductListPage,
    title: 'Product List Page',
    data: { breadcrumb: 'Category' },
  },
  {
    path: 'product/:id',
    component: ProductDetailPage,
    title: 'Product Details Page',
    data: { breadcrumb: 'Product' },
  },
  {
    path: 'cart',
    component: CartPage,
    title: 'Cart',
  },
  {
    path: 'login',
    component: LoginPage,
    title: 'Login',
  },
  {
    path: 'register',
    component: RegisterPage,
    title: 'Register',
  },
  {
    path: 'checkout',
    component: CheckOutPage,
    title: 'Checkout',
    canActivate: [authGuard],
  },
  {
    path: 'order-success',
    component: OrderSuccessPage,
    title: 'Order Success',
  },
  {
    path: 'my-orders',
    component: MyOrdersPage,
    title: 'MyOrders',
    canActivate: [authGuard],
  }
];
