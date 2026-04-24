import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  newUser: User = { username: '', email: '', password: '' };
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    if (!this.newUser.username || !this.newUser.email || !this.newUser.password) {
      this.message = 'Please fill all fields.';
      return;
    }
    this.auth.register(this.newUser);
    this.message = 'Registration successful. Redirecting to login...';
    setTimeout(() => this.router.navigate(['/login']), 800);
  }
}
