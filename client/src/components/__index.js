/**
 * @fileoverview Barrel file for centralizing and re-exporting UI components.
 * Allows cleaner imports across the application (e.g., `import { Header, Spinner } from './components'`).
 * @module Pages
 */

// Form & Input Components.
export { default as GoalForm } from './GoalForm';

// Display & Data Components.
export { default as GoalItem } from './GoalItem';

// Layout & Navigation Components.
export { default as Header } from './Header';

// Feedback & Utility Components.
export { default as Spinner } from './Spinner';
