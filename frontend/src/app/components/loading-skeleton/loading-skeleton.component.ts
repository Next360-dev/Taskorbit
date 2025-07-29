import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="skeleton-container" [ngSwitch]="type">
      
      <!-- Task Card Skeleton -->
      <div *ngSwitchCase="'task-card'" class="skeleton-task-card">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-subtitle"></div>
        <div class="skeleton skeleton-line"></div>
        <div class="skeleton-footer">
          <div class="skeleton skeleton-avatar"></div>
          <div class="skeleton skeleton-button"></div>
        </div>
      </div>

      <!-- Dashboard Stats Skeleton -->
      <div *ngSwitchCase="'stats'" class="skeleton-stats">
        <div class="skeleton skeleton-avatar"></div>
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-subtitle"></div>
      </div>

      <!-- Table Row Skeleton -->
      <div *ngSwitchCase="'table-row'" class="skeleton-table-row">
        <div class="skeleton skeleton-avatar"></div>
        <div class="skeleton skeleton-line"></div>
        <div class="skeleton skeleton-line"></div>
        <div class="skeleton skeleton-button"></div>
      </div>

      <!-- Text Lines Skeleton -->
      <div *ngSwitchCase="'text'" class="skeleton-text-block">
        <div class="skeleton skeleton-line" *ngFor="let line of getLines()"></div>
      </div>

      <!-- Default Skeleton -->
      <div *ngSwitchDefault class="skeleton skeleton-line"></div>
    </div>
  `,
  styles: [`
    .skeleton {
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: loading 1.5s infinite;
      border-radius: 4px;
    }

    .skeleton-task-card {
      padding: 1rem;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      margin-bottom: 1rem;

      .skeleton-title {
        height: 1.5rem;
        width: 70%;
        margin-bottom: 0.5rem;
      }

      .skeleton-subtitle {
        height: 1rem;
        width: 50%;
        margin-bottom: 0.75rem;
      }

      .skeleton-line {
        height: 0.75rem;
        width: 100%;
        margin-bottom: 0.5rem;
      }

      .skeleton-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 1rem;

        .skeleton-avatar {
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 50%;
        }

        .skeleton-button {
          height: 1.5rem;
          width: 4rem;
          border-radius: 0.5rem;
        }
      }
    }

    .skeleton-stats {
      padding: 1.5rem;
      text-align: center;
      border: 1px solid #e5e7eb;
      border-radius: 12px;

      .skeleton-avatar {
        width: 3rem;
        height: 3rem;
        border-radius: 0.5rem;
        margin: 0 auto 1rem;
      }

      .skeleton-title {
        height: 2rem;
        width: 60%;
        margin: 0 auto 0.5rem;
      }

      .skeleton-subtitle {
        height: 1rem;
        width: 80%;
        margin: 0 auto;
      }
    }

    .skeleton-table-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border-bottom: 1px solid #e5e7eb;

      .skeleton-avatar {
        width: 2rem;
        height: 2rem;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .skeleton-line {
        height: 1rem;
        flex: 1;

        &:last-of-type {
          flex: 0.5;
        }
      }

      .skeleton-button {
        height: 2rem;
        width: 5rem;
        border-radius: 0.5rem;
        flex-shrink: 0;
      }
    }

    .skeleton-text-block {
      .skeleton-line {
        height: 1rem;
        margin-bottom: 0.5rem;

        &:nth-child(odd) {
          width: 100%;
        }

        &:nth-child(even) {
          width: 85%;
        }

        &:last-child {
          width: 60%;
        }
      }
    }

    @keyframes loading {
      0% {
        background-position: -200% 0;
      }
      100% {
        background-position: 200% 0;
      }
    }


  `]
})
export class LoadingSkeletonComponent {
  @Input() type: 'task-card' | 'stats' | 'table-row' | 'text' | 'default' = 'default';
  @Input() lines: number = 3;

  getLines(): number[] {
    return Array(this.lines).fill(0).map((_, i) => i);
  }
}