import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, SignupRequest } from '../../../auth/auth';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-signup',
  standalone: true,
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class Signup implements OnInit, OnDestroy {
  signupData: SignupRequest = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
  
  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  
  // Password strength indicators
  passwordStrength = {
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  };

  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is already authenticated
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isAuthenticated => {
        if (isAuthenticated) {
          this.router.navigate(['/dashboard']);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get passwordMismatch(): boolean {
    return this.signupData.password !== this.signupData.confirmPassword && 
           this.signupData.confirmPassword.length > 0;
  }

  get isFormValid(): boolean {
    return this.signupData.name.length >= 2 &&
           this.isValidEmail(this.signupData.email) &&
           this.signupData.password.length >= 6 &&
           !this.passwordMismatch;
  }

  onSignup(): void {
    if (this.isLoading || !this.isFormValid) return;
    
    // Basic validation
    if (!this.signupData.name.trim()) {
      this.errorMessage = 'Please enter your full name.';
      return;
    }

    if (!this.isValidEmail(this.signupData.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    if (this.signupData.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long.';
      return;
    }

    if (this.passwordMismatch) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    
    this.authService.signup(this.signupData).subscribe({
      next: (response) => {
        this.isLoading = false;
        
        if (response.success) {
          // Navigate to login with success message
          this.router.navigate(['/login'], { 
            queryParams: { signupSuccess: 'true' } 
          });
        } else {
          this.errorMessage = response.message;
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Signup failed. Please check your connection and try again.';
        console.error('Signup error:', error);
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  // Social signup methods
  signupWithGoogle(): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    // In a real app, this would integrate with Google OAuth
    this.showSocialSignupMessage('Google');
  }

  signupWithApple(): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    // In a real app, this would integrate with Apple Sign In
    this.showSocialSignupMessage('Apple');
  }

  private showSocialSignupMessage(provider: string): void {
    this.errorMessage = `${provider} signup is not implemented in this demo. Please use the form below.`;
  }

  // Password strength checker
  onPasswordChange(): void {
    const password = this.signupData.password;
    
    this.passwordStrength = {
      hasMinLength: password.length >= 6,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    this.onInputChange();
  }

  getPasswordStrengthScore(): number {
    const strength = this.passwordStrength;
    let score = 0;
    
    if (strength.hasMinLength) score++;
    if (strength.hasUpperCase) score++;
    if (strength.hasLowerCase) score++;
    if (strength.hasNumber) score++;
    if (strength.hasSpecialChar) score++;
    
    return score;
  }

  getPasswordStrengthText(): string {
    const score = this.getPasswordStrengthScore();
    
    if (score <= 2) return 'Weak';
    if (score <= 3) return 'Fair';
    if (score <= 4) return 'Good';
    return 'Strong';
  }

  getPasswordStrengthColor(): string {
    const score = this.getPasswordStrengthScore();
    
    if (score <= 2) return '#ef4444';
    if (score <= 3) return '#f59e0b';
    if (score <= 4) return '#10b981';
    return '#059669';
  }

  // Utility methods
  isValidEmail(email: string): boolean {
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
