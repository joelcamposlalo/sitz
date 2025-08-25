import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
HttpClient

@Injectable({
  providedIn: 'root'
})
export class Dashboardservices {
  constructor(private http: HttpClient) { }

  getDashboardData() {
    return this.http.get('/api/dashboard');
  }

}
