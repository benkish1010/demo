// Example interface
export interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

// Example type alias
export type Status = 'pending' | 'completed' | 'failed';

// Simple greeting function
export function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Function with array and generics
export function calculateSum(numbers: number[]): number {
  return numbers.reduce((sum, num) => sum + num, 0);
}

// Generic function example
export function getFirstItem<T>(items: T[]): T | undefined {
  return items.length > 0 ? items[0] : undefined;
}

// Class example
export class TaskManager {
  private tasks: Array<{ id: number; title: string; status: Status }> = [];
  private nextId = 1;

  addTask(title: string): number {
    const task = {
      id: this.nextId++,
      title,
      status: 'pending' as Status
    };
    this.tasks.push(task);
    return task.id;
  }

  completeTask(id: number): boolean {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = 'completed';
      return true;
    }
    return false;
  }

  getTasks(): Array<{ id: number; title: string; status: Status }> {
    return [...this.tasks];
  }
}
