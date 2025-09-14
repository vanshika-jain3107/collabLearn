// src/app/core/services/auth.service.ts

import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService { // <-- MAKE SURE 'export' IS HERE
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();
  private mockUsers: User[] = [];

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.initAuthState();
  }
  
  private initAuthState() {
    if (isPlatformBrowser(this.platformId)) {
      const userData = localStorage.getItem('activeUser');
      if (userData) {
        const user: User = JSON.parse(userData);
        this.currentUserSubject.next(user);
      }
    }
  }

  signup(name: string): boolean {
    if (this.mockUsers.find(u => u.name.toLowerCase() === name.toLowerCase())) {
      return false;
    }
    const newUser: User = {
      id: name.toLowerCase().replace(/\s+/g, ''),
      name: name
    };
    this.mockUsers.push(newUser);
    this.login(name);
    return true;
  }

  login(name: string): boolean {
    const foundUser = this.mockUsers.find(u => u.name.toLowerCase() === name.toLowerCase());
    if (foundUser) {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('activeUser', JSON.stringify(foundUser));
      }
      this.currentUserSubject.next(foundUser);
      this.router.navigate(['/']);
      return true;
    }
    return false;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('activeUser');
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  public get isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }
}