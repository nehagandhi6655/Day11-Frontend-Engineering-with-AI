
# Day 11 - Frontend Project Guidelines

## Technology
- React with TypeScript
- Vite for development
- FastAPI backend for API integration

## Project Structure
- src/components: Reusable UI components
- src/pages: Page-level components
- src/services: API calls and backend communication
- src/types: Shared TypeScript types, when needed

## Component Guidelines
- Keep components small and reusable.
- Use functional React components and hooks.
- Define TypeScript interfaces for component props.
- Avoid unnecessary re-renders and unnecessary memoization.

## Accessibility
- Use semantic HTML elements.
- Associate every form label with its input.
- Provide accessible button names.
- Support keyboard navigation.
- Include visible focus indicators.
- Use appropriate ARIA attributes when necessary.

## API Integration
- Keep API requests inside src/services.
- Handle loading, success, empty, and error states.
- Validate user input before submission.
- Display meaningful error messages.

## Code Quality
- Use descriptive variable and function names.
- Use stable keys when rendering lists.
- Avoid duplicate code.
- Keep styling organized in CSS files.
