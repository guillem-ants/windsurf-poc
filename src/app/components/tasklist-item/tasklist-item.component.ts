import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-tasklist-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-item" [class.completed]="task.completed">
      <div class="task-content">
        <input 
          type="checkbox" 
          [checked]="task.completed"
          (change)="onToggleComplete()"
          class="task-checkbox"
        >
        <span class="task-title" [class.completed-text]="task.completed">
          {{ task.title }}
        </span>
      </div>
      <button 
        class="delete-btn"
        (click)="onDelete()"
        title="Delete task"
      >
        ✕
      </button>
    </div>
  `,
  styles: [`
    .task-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      margin-bottom: 8px;
      background-color: white;
      transition: all 0.2s ease;
    }

    .task-item:hover {
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .task-item.completed {
      background-color: #f8f9fa;
      opacity: 0.8;
    }

    .task-content {
      display: flex;
      align-items: center;
      flex: 1;
    }

    .task-checkbox {
      margin-right: 12px;
      width: 18px;
      height: 18px;
      cursor: pointer;
    }

    .task-title {
      font-size: 16px;
      color: #333;
      transition: all 0.2s ease;
    }

    .task-title.completed-text {
      text-decoration: line-through;
      color: #888;
    }

    .delete-btn {
      background-color: #ff4757;
      color: white;
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      cursor: pointer;
      font-size: 14px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease;
    }

    .delete-btn:hover {
      background-color: #ff3742;
    }

    .delete-btn:active {
      transform: scale(0.95);
    }
  `]
})
export class TasklistItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggleComplete = new EventEmitter<number>();
  @Output() deleteTask = new EventEmitter<number>();

  onToggleComplete(): void {
    this.toggleComplete.emit(this.task.id);
  }

  onDelete(): void {
    this.deleteTask.emit(this.task.id);
  }
}
