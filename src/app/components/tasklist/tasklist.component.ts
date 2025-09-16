import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TasklistItemComponent } from '../tasklist-item/tasklist-item.component';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-tasklist',
  standalone: true,
  imports: [CommonModule, FormsModule, TasklistItemComponent],
  template: `
    <div class="tasklist-container">
      <header class="header">
        <h1>Task Manager</h1>
        <p class="subtitle">Stay organized and get things done!</p>
      </header>

      <div class="add-task-form">
        <div class="input-group">
          <input
            type="text"
            [(ngModel)]="newTaskTitle"
            (keyup.enter)="addTask()"
            placeholder="Add a new task..."
            class="task-input"
            #taskInput
          >
          <button
            (click)="addTask()"
            [disabled]="!newTaskTitle().trim()"
            class="add-btn"
          >
            Add Task
          </button>
        </div>
      </div>

      <div class="task-stats">
        <div class="stat">
          <span class="stat-number">{{ totalTasks() }}</span>
          <span class="stat-label">Total</span>
        </div>
        <div class="stat">
          <span class="stat-number">{{ completedTasks() }}</span>
          <span class="stat-label">Completed</span>
        </div>
        <div class="stat">
          <span class="stat-number">{{ pendingTasks() }}</span>
          <span class="stat-label">Pending</span>
        </div>
      </div>

      <div class="tasks-section">
        <div class="filter-tabs">
          <button
            (click)="setFilter('all')"
            [class.active]="currentFilter() === 'all'"
            class="filter-btn"
          >
            All Tasks
          </button>
          <button
            (click)="setFilter('pending')"
            [class.active]="currentFilter() === 'pending'"
            class="filter-btn"
          >
            Pending
          </button>
          <button
            (click)="setFilter('completed')"
            [class.active]="currentFilter() === 'completed'"
            class="filter-btn"
          >
            Completed
          </button>
        </div>

        <div class="tasks-list">
          @if (filteredTasks().length === 0) {
            <div class="empty-state">
              <div class="empty-icon">📝</div>
              <h3>{{ getEmptyStateMessage() }}</h3>
              <p>{{ getEmptyStateSubMessage() }}</p>
            </div>
          } @else {
            @for (task of filteredTasks(); track task.id) {
              <app-tasklist-item
                [task]="task"
                (toggleComplete)="toggleTaskCompletion($event)"
                (deleteTask)="deleteTask($event)"
              />
            }
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .tasklist-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .header {
      text-align: center;
      margin-bottom: 32px;
    }

    .header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0 0 8px 0;
    }

    .subtitle {
      color: #7f8c8d;
      font-size: 1.1rem;
      margin: 0;
    }

    .add-task-form {
      margin-bottom: 32px;
    }

    .input-group {
      display: flex;
      gap: 12px;
      max-width: 500px;
      margin: 0 auto;
    }

    .task-input {
      flex: 1;
      padding: 14px 16px;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.2s ease;
    }

    .task-input:focus {
      outline: none;
      border-color: #3498db;
    }

    .add-btn {
      padding: 14px 24px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .add-btn:hover:not(:disabled) {
      background-color: #2980b9;
    }

    .add-btn:disabled {
      background-color: #bdc3c7;
      cursor: not-allowed;
    }

    .task-stats {
      display: flex;
      justify-content: center;
      gap: 32px;
      margin-bottom: 32px;
      padding: 20px;
      background-color: #f8f9fa;
      border-radius: 12px;
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: #2c3e50;
    }

    .stat-label {
      font-size: 0.9rem;
      color: #7f8c8d;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .tasks-section {
      background-color: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-bottom: 24px;
    }

    .filter-btn {
      padding: 10px 20px;
      border: 2px solid #e9ecef;
      background-color: white;
      color: #6c757d;
      border-radius: 20px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .filter-btn:hover {
      border-color: #3498db;
      color: #3498db;
    }

    .filter-btn.active {
      background-color: #3498db;
      border-color: #3498db;
      color: white;
    }

    .tasks-list {
      min-height: 200px;
    }

    .empty-state {
      text-align: center;
      padding: 48px 20px;
      color: #6c757d;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      color: #495057;
    }

    .empty-state p {
      margin: 0;
      font-size: 0.9rem;
    }

    @media (max-width: 600px) {
      .tasklist-container {
        padding: 16px;
      }

      .input-group {
        flex-direction: column;
      }

      .task-stats {
        gap: 16px;
      }

      .filter-tabs {
        flex-wrap: wrap;
      }
    }
  `]
})
export class TasklistComponent {
  private taskService = inject(TaskService);
  
  newTaskTitle = signal('');
  currentFilter = signal<'all' | 'pending' | 'completed'>('all');

  // Computed signals for reactive data
  tasks = this.taskService.tasks;
  
  totalTasks = computed(() => this.tasks().length);
  completedTasks = computed(() => this.tasks().filter(task => task.completed).length);
  pendingTasks = computed(() => this.tasks().filter(task => !task.completed).length);

  filteredTasks = computed(() => {
    const tasks = this.tasks();
    const filter = this.currentFilter();
    
    switch (filter) {
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'pending':
        return tasks.filter(task => !task.completed);
      default:
        return tasks;
    }
  });

  addTask(): void {
    const title = this.newTaskTitle().trim();
    if (title) {
      this.taskService.addTask(title);
      this.newTaskTitle.set('');
    }
  }

  toggleTaskCompletion(taskId: number): void {
    this.taskService.toggleTaskCompletion(taskId);
  }

  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);
  }

  setFilter(filter: 'all' | 'pending' | 'completed'): void {
    this.currentFilter.set(filter);
  }

  getEmptyStateMessage(): string {
    const filter = this.currentFilter();
    switch (filter) {
      case 'completed':
        return 'No completed tasks yet';
      case 'pending':
        return 'No pending tasks';
      default:
        return 'No tasks yet';
    }
  }

  getEmptyStateSubMessage(): string {
    const filter = this.currentFilter();
    switch (filter) {
      case 'completed':
        return 'Complete some tasks to see them here';
      case 'pending':
        return 'All tasks are completed! Great job!';
      default:
        return 'Add your first task to get started';
    }
  }
}
