import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  mensaje = '';
  esError = false;

  constructor(private authService: AuthService) {}

  onLogin() {
    this.authService.login({email: this.email, password: this.password}).subscribe({
      next: () => {
        this.mensaje = "Inicio de sesión exitoso.";
        this.esError = false;
        localStorage.setItem('usuario', this.email);
      },
      error: () => {
        this.mensaje = "Credenciales incorrectas, intenta de nuevo.";
        this.esError = true;
      }
    });
  }
}