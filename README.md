# Drag & Drop Project Manager

A small project-management board built with **TypeScript** and **Webpack**, with no UI framework. Add projects through a form, then drag them between an **Active** list and a **Finished** list. It's a hands-on exercise in TypeScript features: classes, generics, interfaces, decorators, enums, and modules.

## Features

- **Add projects** with a title, description, and number of people assigned
- **Form validation** with a reusable validator (required, min/max length, min/max value)
- **Drag & drop** projects between the *Active* and *Finished* lists using the native HTML5 Drag and Drop API
- **Visual drop feedback**: the target list highlights while you drag over it
- **Quantity counter** on each project card: `+` increases it, `-` decreases it, and decreasing at `1` removes the project
- **Reactive state**: a singleton state manager notifies the lists whenever projects change

## Tech Stack

- [TypeScript](https://www.typescriptlang.org/) (strict mode, experimental decorators)
- [Webpack 5](https://webpack.js.org/) with `ts-loader`
- `webpack-dev-server` for local development
- `clean-webpack-plugin` to clear `dist/` on production builds

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and npm

### Installation

```bash
git clone https://github.com/mohammad-ibrahim-mohammad/DragNDrop.git
cd DragNDrop
npm install
```

### Development

```bash
npm start
```

Starts `webpack-dev-server` and serves the app (by default at `http://localhost:8080`) with live reloading.

### Production build

```bash
npm run build
```

Compiles and minifies the app into `dist/bundle.js` using `webpack.config.prod.cjs`.

## Usage

1. Fill in **Title**, **Description** (at least 5 characters), and **People** (1–5).
2. Click **ADD PROJECT**. The project appears in the *Active Projects* list.
3. Drag a project card onto the *Finished Projects* list to move it (and back again).
4. Use **+** / **-** on a card to change its item count.

> Data is held in memory only, so projects are lost when the page is refreshed.

## Project Structure

```
.
├── index.html                 # Page shell and HTML <template>s
├── app.css                    # Styles
├── webpack.config.cjs         # Dev config
├── webpack.config.prod.cjs    # Production config
├── tsconfig.json
└── src/
    ├── app.ts                 # Entry point
    ├── components/
    │   ├── base-component.ts  # Abstract generic Component class
    │   ├── project-input.ts   # Form component
    │   ├── project-list.ts    # List component (drag target)
    │   └── project-item.ts    # Project card (draggable)
    ├── models/
    │   ├── project.ts         # Project class and ProjectStatus enum
    │   └── drag-drop.ts       # Draggable / DragTarget interfaces
    ├── state/
    │   └── project-state.ts   # Singleton state manager with listeners
    ├── decorators/
    │   └── autobind.ts        # Method decorator that binds `this`
    └── utils/
        └── validation.ts      # Validation helper
```

## How It Works

- **Components**: `Component<T, U>` is an abstract base class that clones an HTML `<template>` and inserts it into a host element. `ProjectInput`, `ProjectList`, and `ProjectItem` extend it.
- **State management**: `ProjectState` is a singleton extending a generic `State<T>` class. Components register listener functions and are re-rendered when projects are added, moved, or changed.
- **Drag & drop**: `ProjectItem` implements `Draggable` and stores the project ID in the drag event. `ProjectList` implements `DragTarget` and updates the project's status on drop.
- **Decorators**: `@autobind` replaces a method with a getter that returns a bound copy, so handlers keep the right `this` when passed to `addEventListener`.

## Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm start`     | Run the dev server with live reload          |
| `npm run build` | Create an optimized production bundle in `dist/` |

## License

ISC
