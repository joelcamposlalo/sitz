import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

HttpClient

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  constructor(private http: HttpClient) { }

  login(correo: string, password: string) {
    return this.http.post('http://10.20.17.2:3000/api/users/login', { correo, password });
  }

  logout() {
    return this.http.post('/api/logout', {});
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }
}
