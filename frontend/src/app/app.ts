import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MainLayoutComponent,
    AuthLayoutComponent,
  ],
})
export class App implements OnInit {
  title = 'TaskOrbit';
  isAuthRoute = false;

  constructor(private router: Router) {}

  ngOnInit() {
    // Listen to route changes to determine layout
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.isAuthRoute = this.checkIfAuthRoute(event.url);
      });

    // Check initial route
    this.isAuthRoute = this.checkIfAuthRoute(this.router.url);
  }

  private checkIfAuthRoute(url: string): boolean {
    const authRoutes = ['/login', '/signup'];
    return authRoutes.some((route) => url.startsWith(route));
  }
}
