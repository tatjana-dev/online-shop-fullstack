import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import {MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { AuthService} from '../../../services/auth-service';
import { LoginResponse } from '../../../models/login-response';
import { UserStore } from '../../../services/user-store';
import { UserModel } from '../../../models/user-model';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, MatButtonModule, RouterLink, MatInputModule, MatFormFieldModule, MatCardModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  authService = inject(AuthService);
  userStore = inject(UserStore);
  router = inject(Router);
  route = inject(ActivatedRoute);

  submitted = false;
  authError = signal("");

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  get email() {
    return this.loginForm.controls.email;
  }

  get password() {
    return this.loginForm.controls.password;
  }

  onLogin() {
    console.log("Login clicked")
    this.submitted = true;
    this.authError.set("")

    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login(this.loginForm.value.email!, this.loginForm.value.password!)
      .subscribe({
        next: (response) => {
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] ?? '/';
          void this.router.navigateByUrl(returnUrl);
        },
        error: (error) => {
          this.authError.set("Invalid email or password")
        }

      })

  }
}


