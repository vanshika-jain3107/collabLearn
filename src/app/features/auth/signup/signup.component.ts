// src/app/features/auth/signup/signup.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  // We need to import the necessary modules for forms and routing
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup; // The '!' tells TypeScript we'll initialize it later.
  errorMessage: string | null = null;

  // We inject the services we need into the constructor.
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  // ngOnInit is a lifecycle hook that runs when the component is first created.
  ngOnInit(): void {
    // We use the FormBuilder to create our form structure.
    this.signupForm = this.fb.group({
      // The 'name' control is required, so the form is invalid if it's empty.
      name: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  onSubmit(): void {
    // Reset any previous error messages.
    this.errorMessage = null;

    // Stop if the form is invalid.
    if (this.signupForm.invalid) {
      return;
    }

    const name = this.signupForm.value.name;
    const success = this.authService.signup(name);

    if (!success) {
      // If the signup service returns false, it means the user already exists.
      this.errorMessage = 'A user with this name already exists.';
    }
    // If signup is successful, the AuthService handles navigation automatically.
  }
}