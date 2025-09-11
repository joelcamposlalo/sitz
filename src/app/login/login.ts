import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Authservice } from '../services/Auth/authservice';
import { CookieService } from 'ngx-cookie-service';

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

  showForgotPasswordModal = false;
  recoveryEmail: string = '';

  constructor(
    private router: Router,
    private authService: Authservice,
    private cookieService: CookieService
  ) {}

  onSubmit() {
    this.isLoading = true;
    this.authService.login(this.email, this.password).subscribe({
      next: (response: any) => {
        this.cookieService.set('token', response.token, {
          expires: 1,
          path: '/',
          secure: true,
          sameSite: 'Strict',
        });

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
    this.showForgotPasswordModal = true;
  }

  closeForgotPassword() {
    this.showForgotPasswordModal = false;
    this.recoveryEmail = '';
  }

  sendRecoveryEmail() {
    if (!this.recoveryEmail) {
      alert('Por favor, ingresa un correo válido');
      return;
    }

    console.log('Enviando correo de recuperación a:', this.recoveryEmail);
    // this.authService.recoverPassword(this.recoveryEmail).subscribe(...);

    alert('Si el correo está registrado, recibirás instrucciones para restablecer tu contraseña.');
    this.closeForgotPassword();
  }
}
