// src/app/features/auth/login/login.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  // Import the modules this component needs to function
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // We create the form with a 'name' control that is required.
    this.loginForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  onSubmit(): void {
    this.errorMessage = null;

    if (this.loginForm.invalid) {
      return;
    }

    const name = this.loginForm.value.name;
    const success = this.authService.login(name);

    if (!success) {
      // If the login service returns false, the user was not found.
      this.errorMessage = 'User not found. Please sign up first.';
    }
    // If successful, the AuthService handles navigating to the main app page.
  }
}