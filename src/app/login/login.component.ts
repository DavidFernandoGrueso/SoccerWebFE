import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; 
import { AuthService } from '../servicios/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  nombre = '';
  email = '';

   constructor(private router: Router, private authService: AuthService) {}

 onLogin() {
    this.authService.login(this.email, this.nombre).subscribe({
      next: (res) => {
        console.log('Login OK:', res);
        localStorage.setItem('token', res.token);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Error de login:', err);
        alert('Usuario o contraseña inválidos');
      }
    });
  }
}
