import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  onLogin() {
    const usernameRegex = /^[a-zA-Z]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

    if (!usernameRegex.test(this.username)) {
      alert('El usuario solo puede contener letras (sin números ni caracteres especiales)');
      return;
    }


    if (!passwordRegex.test(this.password)) {
      alert(' La contraseña debe tener:\n- Mínimo 8 caracteres\n- Al menos 1 mayúscula, 1 minúscula, 1 número y 1 carácter especial');
      return;
    }
    alert(`Bienvenido ${this.username}`);
  }
}