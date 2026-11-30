import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthCustomService } from '../../../../core/auth/authCustom.service';
import { RegisterUserDto } from '../../../../core/models/user.model';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private fb = inject(NonNullableFormBuilder);
  private authService = inject(AuthCustomService);

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    const user: RegisterUserDto = this.registerForm.getRawValue();

    this.authService.addUser(user).subscribe({
      next: (response) => {
        console.log('User registered', response);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}