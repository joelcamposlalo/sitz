import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Authservice } from '../services/Auth/authservice';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  showPassword = false;
  rememberUser = false;
  isLoading = false;

  constructor(private router: Router, private authService: Authservice) {}

  onSubmit() {
    this.isLoading = true;
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Login exitoso:', response);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Error en el login:', error);
      },
      complete: () => {
        this.isLoading = false;
      },
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

onForgotPassword() {
  // navega o abre modal según tu flujo
  // this.router.navigate(['/recuperar']);
  // o bien emitir un evento / abrir diálogo
}
}
