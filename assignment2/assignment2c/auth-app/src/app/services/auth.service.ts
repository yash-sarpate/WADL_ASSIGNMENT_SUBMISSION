import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: User[] = [];
  private currentUser: User | null = null;

  constructor() {
    // restore from localStorage if available
    const raw = localStorage.getItem('auth_users');
    if (raw) {
      try { this.users = JSON.parse(raw); } catch { this.users = []; }
    }
    const cur = localStorage.getItem('auth_current');
    if (cur) {
      try { this.currentUser = JSON.parse(cur); } catch { this.currentUser = null; }
    }
  }

  private persist() {
    localStorage.setItem('auth_users', JSON.stringify(this.users));
    if (this.currentUser) {
      localStorage.setItem('auth_current', JSON.stringify(this.currentUser));
    } else {
      localStorage.removeItem('auth_current');
    }
  }

  register(user: User) {
    this.users.push(user);
    this.persist();
    return true;
  }

  login(email: string, pass: string): boolean {
    const user = this.users.find(u => u.email === email && u.password === pass);
    if (user) {
      this.currentUser = { ...user };
      this.persist();
      return true;
    }
    return false;
  }

  getCurrentUser(): User | null { return this.currentUser; }

  logout() {
    this.currentUser = null;
    this.persist();
  }
}
