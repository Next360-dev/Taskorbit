import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  templateUrl: './auth-layout.html',
  styleUrls: ['./auth-layout.scss'],
  imports: [RouterModule]
})
export class AuthLayoutComponent {
  // Clean auth layout - no sidebar, no header, no notifications
}