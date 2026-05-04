import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../../services/auth-service';
import { RegisterData } from '../../../models/register-data';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { ApiErrorResponse } from '../../../models/api-error-response';

@Component({
  selector: 'app-register-page',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    RouterLink,
  ],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  submitted = false;
  authError = '';

  registerForm = new FormGroup(
    {
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    },
    { validators: [passwordsMatchValidator] },
  );

  get firstName() {
    return this.registerForm.controls.firstName;
  }

  get lastName() {
    return this.registerForm.controls.lastName;
  }

  get email() {
    return this.registerForm.controls.email;
  }

  get password() {
    return this.registerForm.controls.password;
  }

  get confirmPassword() {
    return this.registerForm.controls.confirmPassword;
  }

  onSubmitRegistration() {
    this.submitted = true;
    this.authError = '';

    if (this.registerForm.invalid) {
      return;
    }

    const registerData: RegisterData = {
      firstName: this.registerForm.value.firstName!,
      lastName: this.registerForm.value.lastName!,
      email: this.registerForm.value.email!,
      password: this.registerForm.value.password!,
    };

    this.authService.register(registerData).subscribe({
      next: (response) => {
        this.authService.login(registerData.email, registerData.password).subscribe({
          next: () => {
            const returnUrl = this.route.snapshot.queryParams['returnUrl'] ?? '/';
            void this.router.navigateByUrl(returnUrl);
          },
          error: () => {
            this.authError =
              'Registration succeeded, but automatic login failed. Please log in manually.';
          },
        });
      },
      error: (error) => {
        const apiError = error.error as ApiErrorResponse;

        //Conflict
        if (error.status === 409) {
          this.authError = 'This email is already registered.';
          return;
        }
        //Bad request
        if (error.status === 400 && apiError.errors?.length > 0) {
          this.authError = apiError.errors.join(' ');
          return;
        }

        this.authError = 'Registration failed. Please try again.';
      },
    });
  }
}

export const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (password === confirmPassword) {
    return null;
  }

  return { passwordsMismatch: true };
};
