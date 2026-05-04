import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Navbar} from './components/navbar/navbar';
import { AuthService } from './services/auth-service';

@Component({
  selector: 'app-root',
  imports: [ Navbar, RouterOutlet ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  authService = inject(AuthService)
  protected readonly title = signal('online-shop');

  constructor() {
    this.authService.restoreSession();
  }
}
