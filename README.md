# GrowEasy Todo App - Frontend

The frontend of the GrowEasy Todo App, built with React Native and Expo.

## Overview

This React Native application provides a modern, intuitive interface for managing tasks. It's built with TypeScript for type safety and uses NativeWind for styling (Tailwind CSS for React Native).

## Features

- ✅ **User Authentication**: Secure registration and login
- ✅ **Task Management**: Create, read, update, and delete todos
- ✅ **Task Editing**: Edit task titles with a modal interface
- ✅ **Task Completion**: Mark tasks as complete/incomplete with animations
- ✅ **Responsive UI**: Mobile-first design with smooth animations
- ✅ **Empty States**: Beautiful empty state for task list
- ✅ **Local Storage**: Persistent authentication tokens
- ✅ **Optimistic Updates**: Real-time UI updates before API responses
- ✅ **Error Handling**: Comprehensive error handling with user feedback

## Screenshots

|                Dashboard                |              Login              |               Profile               |              SignUp               |
| :-------------------------------------: | :-----------------------------: | :---------------------------------: | :-------------------------------: |
| ![Dashboard](screenshots/dashboard.png) | ![Login](screenshots/login.png) | ![Profile](screenshots/profile.png) | ![signUp](screenshots/signUp.png) |

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **State Management**: React Hooks
- **API Communication**: Axios with interceptors
- **UI Components**: React Native elements and Expo vector icons

## Architecture

The frontend follows a modular component architecture:

- `src/components/`: Reusable UI components (TodoItem, EditTaskModal)
- `src/screens/`: Screen components (HomeScreen, ProfileScreen, etc.)
- `src/services/`: API and authentication services
- `src/context/`: Authentication context

## Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npx expo start
```

## API Integration

The frontend communicates with the backend API through the service layer in `src/services/api.ts`, which includes:

- Authentication (login, register)
- Todo management (create, read, update, delete)
- Profile management

## Design Decisions

- **Type Safety**: Comprehensive TypeScript interfaces for type-safe API interactions
- **Component Modularity**: Reusable components for maintainability
- **Error Handling**: Proper error handling with user feedback
- **Optimistic Updates**: Immediate UI updates with rollback capability
