// src/app/shared/components/header/header.component.ts

import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  // We make authService public so we can access it directly from the template
  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}