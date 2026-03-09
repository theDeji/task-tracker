# Task Tracker

A clean, minimal task management app built with React Native, Expo, and TypeScript.

## Features

- View, create, and delete tasks
- Mark tasks as complete or incomplete
- Filter by All / Active / Completed
- Tasks persist across app restarts via AsyncStorage
- Empty task validation with inline error feedback
- Empty state handling per filter

## Setup

```bash
npm install
npx expo start
```

Scan the QR code with the Expo Go app (iOS or Android) or press `i` for iOS simulator / `a` for Android emulator.

## Libraries

| Library | Reason |
|---|---|
| `expo ~55` | Managed workflow — zero native config, easy to run |
| `@react-native-async-storage/async-storage` | Simple, well-maintained local persistence for React Native |
| `expo-status-bar` | Consistent status bar styling across platforms |

No UI library was used intentionally — the assessment called for a clean, simple implementation and vanilla `StyleSheet` is sufficient for this scope.

## Project Structure

```
task-tracker/
├── App.tsx                    # Root screen, composes all components
├── index.ts                   # Expo entry point
├── src/
│   ├── types/index.ts         # Shared TypeScript types (Task, FilterType)
│   ├── hooks/useTasks.ts      # All task logic + AsyncStorage persistence
│   └── components/
│       ├── Header.tsx         # App title + active task count
│       ├── TaskInput.tsx      # Input field with validation + disabled state
│       ├── FilterBar.tsx      # All / Active / Completed filter tabs
│       ├── TaskList.tsx       # FlatList, loading indicator, empty state routing
│       ├── EmptyState.tsx     # Empty state UI per filter
│       └── TaskItem.tsx       # Individual task row with toggle and delete
```

## What I'd Improve With More Time

- **Swipe-to-delete** using `react-native-gesture-handler` for a more native feel
- **Drag-to-reorder** tasks with `react-native-draggable-flatlist`
- **Due dates** with a date picker and overdue indicators
- **Haptic feedback** on task completion using `expo-haptics`
- **Animations** on task add/remove using `react-native-reanimated`
- **Edit tasks** — tap a task to edit its title inline, with save/cancel actions
- **Unit tests** for the `useTasks` hook covering edge cases
