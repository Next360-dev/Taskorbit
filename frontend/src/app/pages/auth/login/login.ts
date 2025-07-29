import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, LoginRequest } from '../../../auth/auth';
import { NotificationService } from '../../../services/notification.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class Login implements OnInit, OnDestroy {
  credentials: LoginRequest = {
    email: '',
    password: ''
  };
  
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  returnUrl = '/dashboard';
  
  // Demo credentials for easy testing
  demoCredentials = [
    { email: 'admin@taskorbit.com', password: 'password', role: 'Admin' },
    { email: 'manager@taskorbit.com', password: 'password', role: 'Manager' },
    { email: 'user@taskorbit.com', password: 'password', role: 'User' }
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    // Check if user is already authenticated
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isAuthenticated => {
        if (isAuthenticated) {
          this.router.navigate([this.returnUrl]);
        }
      });

    // Get return URL from route parameters or default to dashboard
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
    
    // Check for success message from signup
    const signupSuccess = this.route.snapshot.queryParams['signupSuccess'];
    if (signupSuccess) {
      this.successMessage = 'Account created successfully! Please sign in.';
      this.notificationService.success('Account created successfully! Please sign in.');
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onLogin(): void {
    if (this.isLoading) return;
    
    // Basic validation
    if (!this.credentials.email || !this.credentials.password) {
      this.errorMessage = 'Please enter both email and password.';
      this.notificationService.error('Please enter both email and password.');
      return;
    }

    if (!this.isValidEmail(this.credentials.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      this.notificationService.error('Please enter a valid email address.');
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        this.isLoading = false;
        
        if (response.success) {
          // Navigate to return URL or dashboard
          this.notificationService.success('Welcome back! Login successful.');
          this.router.navigate([this.returnUrl]);
        } else {
          this.errorMessage = response.message;
          this.notificationService.error(response.message);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Login failed. Please check your connection and try again.';
        this.notificationService.error('Login failed. Please check your connection and try again.');
        console.error('Login error:', error);
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // Social login methods
  loginWithGoogle(): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    // In a real app, this would integrate with Google OAuth
    this.showSocialLoginMessage('Google');
  }

  loginWithApple(): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    // In a real app, this would integrate with Apple Sign In
    this.showSocialLoginMessage('Apple');
  }

  private showSocialLoginMessage(provider: string): void {
    this.errorMessage = `${provider} login is not implemented in this demo. Use the demo credentials below.`;
  }

  // Demo login methods
  loginWithDemo(credentials: { email: string; password: string; role: string }): void {
    this.credentials = { email: credentials.email, password: credentials.password };
    this.onLogin();
  }

  // Forgot password
  onForgotPassword(): void {
    if (!this.credentials.email) {
      this.errorMessage = 'Please enter your email address first.';
      return;
    }

    if (!this.isValidEmail(this.credentials.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    // In a real app, this would send a password reset email
    this.successMessage = `Password reset instructions have been sent to ${this.credentials.email}`;
    this.errorMessage = '';
  }

  // Utility methods
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Clear messages when user starts typing
  onInputChange(): void {
    if (this.errorMessage || this.successMessage) {
      this.errorMessage = '';
      this.successMessage = '';
    }
  }
}
