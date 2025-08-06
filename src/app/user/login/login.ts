import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  username = '';
  password = '';
  error = '';

  constructor(private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      this.error = 'Username and password required.';
      return;
    }
    // Demo: Only allow admin/1234
    if (this.username === 'admin' && this.password === '1234') {
      localStorage.setItem('quizUser', this.username);
      this.router.navigate(['/quiz']);
    } else {
      this.error = 'Invalid username or password.';
    }
  }
}
