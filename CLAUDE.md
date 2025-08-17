# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Astro-based journaling application with Editor.js integration, calendar navigation, and local storage persistence. Users can create multiple journal entries per day with rich text editing and autosave functionality.

## Architecture

- **Framework**: Astro v5+ with TypeScript (strict mode)
- **Editor**: Editor.js with plugins (Header, List, Paragraph, Quote, Code)
- **Storage**: Browser localStorage for journal entries
- **Date Handling**: date-fns for date manipulation and formatting
- **Structure**: File-based routing in `src/pages/`
- **Components**: Astro components in `src/components/`
- **Utilities**: Storage and data management in `src/lib/`

## Key Features

- Rich text editor with autosave (1-second delay after typing stops)
- Calendar sidebar for browsing entries by date
- Multiple entries per day support
- Local storage persistence
- Entry titles and timestamps
- Visual indicators for dates with entries

## Development Commands

```bash
# Install dependencies
yarn install

# Start development server (localhost:4321)
yarn dev

# Build for production
yarn build

# Preview production build locally
yarn preview

# Run Astro CLI commands
yarn astro [command]

# Get Astro CLI help
yarn astro --help

# Run tests
yarn test

# Run tests with UI
yarn test:ui

# Run tests once (CI mode)
yarn test:run

# Run tests with coverage
yarn test:coverage
```

## Key Configuration

- **TypeScript**: Extends `astro/tsconfigs/strict` for maximum type safety
- **File-based routing**: Each `.astro` or `.md` file in `src/pages/` becomes a route
- **Module type**: ESM (`"type": "module"`)
- **Testing**: Vitest with Happy-DOM for component testing

## Testing

The project uses Vitest for testing with Happy-DOM as the test environment. Tests are located in the `tests/` directory.

### Key Test Coverage

- **Calendar Component**: Month navigation, date selection, CSS class application
- **Month Differentiation**: Ensures current vs other month days are properly styled
- **Date Selection**: Verifies correct date selection and event dispatching
- **Entry Display**: Tests journal entry loading and display

### Running Tests

- `yarn test` - Run tests in watch mode
- `yarn test:run` - Run tests once (for CI)
- `yarn test:ui` - Run tests with Vitest UI
- `yarn test:coverage` - Generate test coverage report