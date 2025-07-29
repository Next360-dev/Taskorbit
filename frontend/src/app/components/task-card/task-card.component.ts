import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assignee?: {
    name: string;
    avatar?: string;
  };
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-card fade-in" (click)="onCardClick()">
      <div class="task-priority" [class]="priority"></div>
      
      <div class="task-header">
        <h3 class="task-title">{{ task.title }}</h3>
        <span class="task-status" [class]="task.status">
          {{ getStatusLabel(task.status) }}
        </span>
      </div>
      
      <p class="task-description" *ngIf="task.description">
        {{ task.description }}
      </p>
      
      <div class="task-footer">
        <div class="task-assignee" *ngIf="task.assignee">
          <div class="avatar">
            {{ getInitials(task.assignee.name) }}
          </div>
          <span class="name">{{ task.assignee.name }}</span>
        </div>
        
        <div class="task-due-date" *ngIf="task.dueDate" [class]="getDueDateClass()">
          {{ formatDueDate(task.dueDate) }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-card {
      position: relative;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      padding: 1rem;
      margin-bottom: 1rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      cursor: pointer;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
      }

      .task-priority {
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        border-radius: 12px 0 0 12px;

        &.high { background: #ef4444; }
        &.medium { background: #f59e0b; }
        &.low { background: #22c55e; }
      }

      .task-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 0.75rem;

        .task-title {
          font-weight: 600;
          color: #1f2937;
          margin: 0;
          font-size: 1rem;
          flex: 1;
          margin-right: 0.5rem;
        }

        .task-status {
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 500;
          white-space: nowrap;

          &.todo {
            background: rgba(156, 163, 175, 0.2);
            color: #4b5563;
          }

          &.in-progress {
            background: rgba(59, 130, 246, 0.2);
            color: #1e40af;
          }

          &.completed {
            background: rgba(34, 197, 94, 0.2);
            color: #166534;
          }
        }
      }

      .task-description {
        color: #6b7280;
        font-size: 0.875rem;
        margin-bottom: 1rem;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .task-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .task-assignee {
          display: flex;
          align-items: center;
          gap: 0.5rem;

          .avatar {
            width: 1.5rem;
            height: 1.5rem;
            border-radius: 50%;
            background: linear-gradient(135deg, #4f46e5, #7c3aed);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 0.75rem;
            font-weight: 600;
          }

          .name {
            font-size: 0.75rem;
            color: #6b7280;
          }
        }

        .task-due-date {
          font-size: 0.75rem;
          color: #6b7280;

          &.overdue {
            color: #dc2626;
            font-weight: 600;
          }

          &.due-soon {
            color: #f59e0b;
            font-weight: 600;
          }
        }
      }
    }


  `]
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() cardClick = new EventEmitter<Task>();

  get priority(): string {
    return this.task.priority;
  }

  onCardClick(): void {
    this.cardClick.emit(this.task);
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'todo': return 'To Do';
      case 'in-progress': return 'In Progress';
      case 'completed': return 'Completed';
      default: return status;
    }
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  formatDueDate(date: Date): string {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `${Math.abs(diffDays)} days overdue`;
    } else if (diffDays === 0) {
      return 'Due today';
    } else if (diffDays === 1) {
      return 'Due tomorrow';
    } else if (diffDays <= 7) {
      return `Due in ${diffDays} days`;
    } else {
      return date.toLocaleDateString();
    }
  }

  getDueDateClass(): string {
    if (!this.task.dueDate) return '';
    
    const now = new Date();
    const diffTime = this.task.dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return 'overdue';
    } else if (diffDays <= 2) {
      return 'due-soon';
    }
    return '';
  }
}