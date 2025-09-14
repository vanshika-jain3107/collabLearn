// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { SignupComponent } from './features/auth/signup/signup.component';
import { CollaborationComponent } from './features/collaboration/collaboration.component';
import { TopicChatComponent } from './features/collaboration/components/topic-chat/topic-chat.component';
import { TopicListComponent } from './features/collaboration/components/topic-list/topic-list.component';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // Public routes for authentication
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  // Main application route, protected by the authGuard
  {
    path: '', // This is the root URL (e.g., http://localhost:4200/)
    component: CollaborationComponent,
    canActivate: [authGuard], // The guard runs before this route can be accessed
    children: [
      // Nested routes that will render inside CollaborationComponent
      { path: '', component: TopicListComponent }, // Default child route
      { path: 'topics/:id', component: TopicChatComponent }, // Route for a specific chat
    ]
  },
  
  // Wildcard route to redirect any unknown URLs to the home page
  { path: '**', redirectTo: '' }
];