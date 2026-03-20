# Project Context: Browser Extension Manager (Full-Stack)

## 🎯 Project Overview

This is a Frontend Mentor challenge project focused on building a Browser Extension Manager UI. The goal is to demonstrate a clean full-stack integration using modern web technologies.

## 🛠 Tech Stack

- **Frontend:** Vue 3 (Composition API), Vite, TypeScript, Tailwind CSS.
- **State Management:** Pinia (for centralized extension data and filtering).
- **Backend:** Node.js, Express, TypeScript.
- **Communication:** Axios for REST API calls.

## 📂 Directory Structure

### 1. Client (Frontend) - `/client`

- `src/components/`: Atomic UI components (e.g., `ExtensionCard.vue`, `ExtensionList.vue`).
- `src/stores/`: Pinia stores handling global state and API logic (`useExtensionStore.ts`).
- `src/types/`: TypeScript interfaces and definitions for data consistency.
- `public/assets/`: images assets.

### 2. Server (Backend) - `/server`

- `src/index.ts`: Server entry point, middleware configuration, and CORS setup.
- `src/routes/`: API route definitions (prefixed with `/api`).

## ⚙️ Development Standards & Rules

- **Type Safety:** Strict TypeScript usage. Always define Interfaces for API responses; **avoid using `any`**.
- **CORS Policy:** The backend is configured to allow requests from `http://localhost:5173` (Vite default port).
- **Component Pattern:** Follow the "Data Down, Actions Up" pattern. Components should emit events, and the Pinia Store should handle API synchronization.
- **Styling:** Use Tailwind CSS utility classes. Stick to the design tokens (colors/spacing) provided in the Frontend Mentor style guide.

## 📡 API Endpoints (Base URL: http://localhost:3000)

- `GET /api/extensions`: Fetch all extension records.
- `PATCH /api/extensions/:id`: Update the status (`active`/`inactive`) of a specific extension.
- `DELETE /api/extensions/:id`: Remove an extension from the database.
