import { greet, calculateSum, User } from './utils';

// Main application entry point
function main(): void {
  console.log('🚀 Simple TypeScript Project');
  
  // Example usage of utility functions
  const message = greet('World');
  console.log(message);
  
  const sum = calculateSum([1, 2, 3, 4, 5]);
  console.log(`Sum of numbers: ${sum}`);
  
  // Example with interface
  const user: User = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    isActive: true
  };
  
  console.log('User:', user);
  console.log(`Hello, ${user.name}! Your email is ${user.email}`);
}

// Run the application
if (require.main === module) {
  main();
}

export { main };