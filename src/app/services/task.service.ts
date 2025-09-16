import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.interface';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'tasks';
  private nextId = 1;
  
  // Using Angular signals for reactive state management
  private tasksSignal = signal<Task[]>([]);
  
  // Public readonly signal for components to subscribe to
  public readonly tasks = this.tasksSignal.asReadonly();

  constructor() {
    this.loadTasksFromStorage();
  }

  private loadTasksFromStorage(): void {
    const storedTasks = localStorage.getItem(this.STORAGE_KEY);
    if (storedTasks) {
      const tasks: Task[] = JSON.parse(storedTasks);
      this.tasksSignal.set(tasks);
      // Set nextId to be higher than the highest existing id
      if (tasks.length > 0) {
        this.nextId = Math.max(...tasks.map(task => task.id)) + 1;
      }
    }
  }

  private saveTasksToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasksSignal()));
  }

  addTask(title: string): void {
    if (title.trim()) {
      const newTask: Task = {
        id: this.nextId++,
        title: title.trim(),
        completed: false
      };
      
      const currentTasks = this.tasksSignal();
      this.tasksSignal.set([...currentTasks, newTask]);
      this.saveTasksToStorage();
    }
  }

  deleteTask(id: number): void {
    const currentTasks = this.tasksSignal();
    const updatedTasks = currentTasks.filter(task => task.id !== id);
    this.tasksSignal.set(updatedTasks);
    this.saveTasksToStorage();
  }

  toggleTaskCompletion(id: number): void {
    const currentTasks = this.tasksSignal();
    const updatedTasks = currentTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.tasksSignal.set(updatedTasks);
    this.saveTasksToStorage();
  }

  getTasks(): Task[] {
    return this.tasksSignal();
  }
}
