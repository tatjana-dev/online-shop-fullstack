import { Component, computed, inject, signal } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatBadgeModule} from '@angular/material/badge';
import { CartStore } from '../../services/cart-store';
import {Router, RouterLink} from '@angular/router';
import { MatMenu, MatMenuItem, MatMenuModule } from '@angular/material/menu';
import { UserStore } from '../../services/user-store';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    RouterLink,
    MatMenu,
    MatMenuItem,
    MatMenuModule,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  cartStore = inject(CartStore);
  authService = inject(AuthService);
  userStore = inject(UserStore);
  router = inject(Router);
  numberOfCartItems = this.cartStore.totalItems;

  showBadge = computed(() => this.numberOfCartItems() > 0);

  onLogout() {
    const currentUrl = this.router.url
    this.authService.logout();

    if (currentUrl.startsWith("/checkout")) {
      void this.router.navigate(['/cart']);
      return;
    }

    if (currentUrl.startsWith("/my-orders")) {
      void this.router.navigate(['/']);
    }
  }
}
