import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css',
})
export class LoginPageComponent implements OnInit {
  username = '';
  password = '';
  submitting = false;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    this.submitting = true;
    this.auth.login();
    this.router.navigate(['/dashboard']).then(() => {
      this.submitting = false;
    });
  }

  onForgotPassword(event: Event): void {
    event.preventDefault();
    // TODO: Navigate to forgot-password page or open modal when API is ready
    console.log('Forgot password – integrate with API later');
  }
}
