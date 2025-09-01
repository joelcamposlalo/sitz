import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

HttpClient

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  constructor(private http: HttpClient) { }

  login(email: string, password: string) {
    return this.http.get('http://10.20.79.148:3000/users');
  }

  logout() {
    return this.http.post('/api/logout', {});
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }
}
