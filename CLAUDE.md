# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Todo application built with React, TypeScript, and Vite. It features a custom internationalization (i18n) system supporting Chinese and English, with localStorage persistence for both todos and language preferences.

## Development Commands

```bash
# Start development server (runs on http://localhost:5173 or next available port)
npm run dev

# Build for production (runs TypeScript compiler + Vite build)
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Architecture

### State Management Pattern

The app uses **custom React hooks** for state management instead of external libraries:

- **`useTodos()`** - Manages todo CRUD operations with automatic localStorage persistence
- **`useFilter()`** - Manages filter state (all/active/completed) and provides filtered todo lists
- **`useTranslation()`** - Provides translation function `t()` and language switching

State flows **unidirectionally** from App.tsx down to child components via props. No prop drilling for i18n - it uses React Context.

### Component Organization

Components follow a **feature-based structure** with co-located styles:

```
src/components/
  ComponentName/
    ComponentName.tsx       # Component logic
    ComponentName.module.css # Scoped styles
```

Each component is self-contained with its own CSS module. No shared component library or design system.

### Internationalization System

**Custom lightweight i18n** (no external libraries):

- **Context Provider**: `LanguageProvider` wraps the entire app in `main.tsx`
- **Translation Storage**: All translations in `src/i18n/translations.ts` with nested dot-notation keys (e.g., `'app.title'`, `'input.placeholder'`)
- **Variable Interpolation**: `t('stats.text', { total, completed })` replaces `{total}` and `{completed}` in translation strings
- **Persistence**: Language preference stored in localStorage with key `'app-language'`
- **Default Language**: Chinese (`'zh'`)

To add translations:
1. Add key to `Translations` interface in `translations.ts`
2. Add translations for both `zh` and `en`
3. Use in component: `const { t } = useTranslation(); t('your.key')`

### Data Persistence

**localStorage** is used for all persistence:

- **Todos**: Key `'todos'`, auto-saved on every state change via `useEffect` in `useTodos`
- **Language**: Key `'app-language'`, saved when language changes in `LanguageProvider`

**Data Migration**: The `loadTodos()` function includes migration logic to add `priority` field to old todos that don't have it (defaults to `'medium'`).

### Styling System

**CSS Modules** with scoped class names:
- Import: `import styles from './Component.module.css'`
- Usage: `className={styles.className}`
- Global styles in `src/index.css` (body, background gradient)
- App-level styles in `src/App.module.css`

**Design Tokens** (hardcoded in CSS):
- Primary gradient: `#667eea` to `#764ba2`
- Priority colors defined in `PRIORITY_CONFIG` in `src/types/todo.ts`
- No CSS variables or theme system

### Type Definitions

All types centralized in `src/types/`:
- **`todo.ts`**: Core domain types (`Todo`, `Priority`, `FilterType`, `PRIORITY_CONFIG`)
- **`i18n.ts`**: Would contain i18n types if created (currently types are in `translations.ts`)

`PRIORITY_CONFIG` contains **only styling properties** (colors), not labels. Labels come from translations.

### Component Props Pattern

Components receive **callbacks and data** via props, no context drilling except for i18n:

```typescript
// Parent (App.tsx) owns state and passes down
<TodoInput onAdd={addTodo} />
<TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />

// Children call callbacks to update parent state
onAdd(text, priority)  // Triggers addTodo in parent
```

### Key Files

- **`src/main.tsx`**: Entry point, wraps App with `LanguageProvider`
- **`src/App.tsx`**: Main container, orchestrates all state and child components
- **`src/i18n/LanguageProvider.tsx`**: Context provider for language state
- **`src/i18n/useTranslation.ts`**: Hook for accessing translations
- **`src/utils/localStorage.ts`**: Persistence utilities with error handling and migration

## Important Patterns

### Adding New Features

1. **New Component**: Create folder in `src/components/` with `.tsx` and `.module.css`
2. **New State**: Add custom hook in `src/hooks/` if state is reusable
3. **New Text**: Add to `translations.ts` in both languages
4. **New Type**: Add to appropriate file in `src/types/`

### Priority System

Todos have three priority levels: `'high'`, `'medium'`, `'low'`

- Visual styling (colors, borders) defined in `PRIORITY_CONFIG`
- Labels come from translations (`t('priority.high')`)
- Default priority is `'medium'`

### Filter System

Three filter types: `'all'`, `'active'`, `'completed'`

- Filter state managed by `useFilter` hook
- Filtering logic in `getFilteredTodos()` function
- Filter UI in `FilterBar` component

## Technology Stack

- **React 18.2** with TypeScript
- **Vite 5.1** for build tooling and dev server
- **CSS Modules** for styling (no Tailwind, no CSS-in-JS)
- **No external state management** (Redux, Zustand, etc.)
- **No i18n library** (custom implementation)
- **No UI library** (Material-UI, Ant Design, etc.)
- **No testing framework** configured

## Notes

- This is a **client-only** application with no backend
- No routing (single page application)
- No authentication or user management
- IDs generated using `Date.now()` (sufficient for single-user app)
- TypeScript strict mode enabled
- ESLint configured with React-specific rules
