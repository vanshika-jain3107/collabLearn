// src/app/features/collaboration/collaboration.component.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-collaboration',
  standalone: true,
  // Import the components and modules this layout needs
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './collaboration.component.html',
})
export class CollaborationComponent {}