/**
 * @fileoverview Barrel file for centralizing and re-exporting authentication and page components.
 * Allows cleaner imports across the application (e.g., `import { Dashboard, Login } from './pages'`).
 * @module Pages
 */

// Protected views.
export { default as Dashboard } from './Dashboard';

// Authentication views.
export { default as Login } from './Login';
export { default as Register } from './Register';
