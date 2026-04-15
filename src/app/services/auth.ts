import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private userSub = new BehaviorSubject<User | null>(null);
  user$ = this.userSub.asObservable();

  constructor() {
    this.checkToken();
  }

  private checkToken() {
    const rawUserData = localStorage.getItem('currentUser');
    if (rawUserData) {
      this.userSub.next(JSON.parse(rawUserData));
    }
  }

  register(user: User): boolean {
    const usersStr = localStorage.getItem('users') || '[]';
    const users: User[] = JSON.parse(usersStr);
    
    if (users.find(u => u.email === user.email)) {
      return false; // User already exists
    }
    
    const newUser = { ...user, id: window.crypto.randomUUID() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return true; // Registration successful
  }

  login(email: string, password: string): boolean {
    const usersStr = localStorage.getItem('users') || '[]';
    const users: User[] = JSON.parse(usersStr);

    const match = users.find(u => u.email === email && u.password === password);
    if (match) {
      const { password, ...safeUser } = match;
      localStorage.setItem('currentUser', JSON.stringify(safeUser));
      this.userSub.next(safeUser);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.userSub.next(null);
  }
}
