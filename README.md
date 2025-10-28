# Simple TypeScript Project

A basic TypeScript project template with example code demonstrating common TypeScript features.

## Features

- TypeScript configuration with strict mode
- Example interfaces, types, and classes
- Utility functions demonstrating generics
- Build and development scripts
- Clean project structure

## Project Structure

```
├── src/
│   ├── index.ts      # Main application entry point
│   └── utils.ts      # Utility functions and examples
├── dist/             # Compiled JavaScript output (generated)
├── package.json      # Project dependencies and scripts
├── tsconfig.json     # TypeScript configuration
└── README.md         # This file
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

### Development

1. Run in development mode (with ts-node):
   ```bash
   npm run dev
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Run the compiled JavaScript:
   ```bash
   npm start
   ```

4. Clean build artifacts:
   ```bash
   npm run clean
   ```

## TypeScript Features Demonstrated

- **Interfaces**: `User` interface for type safety
- **Type Aliases**: `Status` union type
- **Generics**: `getFirstItem<T>` function
- **Classes**: `TaskManager` with private properties
- **Functions**: Various function examples with type annotations
- **Modules**: Import/export patterns

## Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Run the compiled application
- `npm run dev` - Run with ts-node for development
- `npm run clean` - Remove build artifacts

## License

MIT
# demo
