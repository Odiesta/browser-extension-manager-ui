# Browser Extension Manager - Full Stack Application

![Browser Extension Manager UI](./preview.png)

---

![Browser Extension Manager UI Dark](./preview-dark.png)

A modern, full-stack browser extension management application built with Vue 3, Node.js, and TypeScript. This project implements a responsive UI for managing browser extensions with dark mode support, filtering capabilities, and real-time state management.

Currently getting data from frontend. To get data from backend copy the content in useExtensionStoreServer.ts into useExtensionStore.ts or change the name of useExtensionStoreServer.ts into useExtensionStore.ts

## 🚀 Features

### Frontend (Vue 3)

- **Dark Mode Toggle**: Switch between light and dark themes with system preference detection
- **Extension Filtering**: Filter extensions by status (All, Active, Inactive)
- **Real-time Updates**: Toggle extension activation status with immediate UI feedback
- **Responsive Design**: Mobile-first responsive layout using Tailwind CSS
- **Type Safety**: Full TypeScript integration with strict typing
- **State Management**: Centralized state using Pinia store
- **Component Architecture**: Modular Vue components with Composition API

### Backend (Node.js/Express)

- **RESTful API**: Complete CRUD operations for extensions
- **CORS Configuration**: Secure cross-origin requests from frontend
- **Mock Database**: In-memory data storage with UUID generation
- **TypeScript**: Full TypeScript support for backend development

## 🛠 Tech Stack

### Frontend

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: Pinia
- **HTTP Client**: Axios
- **Language**: TypeScript
- **Font**: Noto Sans (Google Fonts)

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **CORS**: CORS middleware
- **Development**: Nodemon for hot reload
- **UUID**: UUID generation for unique IDs

## 📁 Project Structure

```
browser-extension-manager/
├── client/                    # Vue 3 Frontend
│   ├── src/
│   │   ├── components/        # Vue components
│   │   │   ├── ExtensionCard.vue
│   │   │   ├── ExtensionList.vue
│   │   │   └── ...
│   │   ├── composables/       # Vue composables
│   │   │   └── useDarkTheme.ts
│   │   ├── stores/           # Pinia stores
│   │   │   └── useExtensionStore.ts
│   │   ├── types/            # TypeScript interfaces
│   │   │   └── extension.ts
│   │   ├── App.vue           # Main application component
│   │   ├── main.ts           # Application entry point
│   │   └── style.css         # Global styles with Tailwind
│   ├── public/               # Static assets
│   │   └── assets/images/    # Extension logos and icons
│   ├── index.html            # HTML template
│   ├── package.json          # Frontend dependencies
│   └── vite.config.ts        # Vite configuration
│
├── server/                   # Node.js Backend
│   ├── src/
│   │   ├── routes/          # API routes
│   │   │   └── extensions.ts
│   │   └── index.ts         # Server entry point
│   ├── package.json         # Backend dependencies
│   └── tsconfig.json        # TypeScript configuration
│
├── README.md                # Project documentation
├── style-guide.md          # Design specifications
└── preview.jpg             # Project preview image
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd browser-extension-manager
   ```

2. **Install backend dependencies**

   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the backend server** (from `/server` directory)

   ```bash
   npm run dev
   ```

   Server runs on: `http://localhost:3000`

2. **Start the frontend development server** (from `/client` directory)

   ```bash
   npm run dev
   ```

   Frontend runs on: `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint              | Description                |
| ------ | --------------------- | -------------------------- |
| GET    | `/api/extensions`     | Fetch all extensions       |
| GET    | `/api/extensions/:id` | Fetch a specific extension |
| POST   | `/api/extensions`     | Create a new extension     |
| PATCH  | `/api/extensions/:id` | Update extension status    |
| DELETE | `/api/extensions/:id` | Remove an extension        |

### Example Extension Object

```json
{
  "id": "uuid-string",
  "logo": "./assets/images/logo-devlens.svg",
  "name": "DevLens",
  "description": "Quickly inspect page layouts and visualize element boundaries.",
  "isActive": true
}
```

## 🎨 Design System

### Colors

- **Neutral Palette**: 900-0 scale for backgrounds and text
- **Red Palette**: 700-400 scale for interactive elements
- **Gradients**: Light and dark theme gradients

### Typography

- **Font Family**: Noto Sans
- **Weights**: 400 (Regular), 500 (Medium), 700 (Bold)
- **Base Size**: 16px

### Dark Mode Implementation

The application features a sophisticated dark mode system with:

- **Theme Persistence**: Saves user preference in localStorage
- **System Detection**: Automatically detects OS theme preference
- **Smooth Transitions**: CSS transitions for theme switching
- **Icon Switching**: Sun/moon icons based on current theme

## 🔧 Development

### Frontend Development

- Uses Vue 3 Composition API for reactive components
- Pinia store manages extension data and API calls
- Tailwind CSS utility classes for styling
- TypeScript interfaces ensure type safety

### Backend Development

- Express.js with TypeScript
- In-memory data storage (can be extended to database)
- CORS configured for local development
- RESTful API design

### Available Scripts

**Frontend (`/client`)**

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

**Backend (`/server`)**

```bash
npm run dev      # Start development server with nodemon
npm run build    # Compile TypeScript to JavaScript
npm start        # Start production server
```

## 🧪 Testing

### API Testing

You can test the API endpoints using tools like:

- **Postman**: Import the collection from `/docs/postman-collection.json`
- **cURL**: Command-line HTTP requests
- **Browser DevTools**: Network tab for API calls

### Example API Calls

```bash
# Get all extensions
curl http://localhost:3000/api/extensions

# Toggle extension status
curl -X PATCH http://localhost:3000/api/extensions/:id \
  -H "Content-Type: application/json" \
  -d '{"isActive": false}'
```

## 🎯 Key Features in Detail

### 1. Dark Mode System

- **useDarkTheme Composable**: Centralized theme management
- **CSS Custom Properties**: Theme-aware styling with Tailwind
- **LocalStorage**: Persists user theme preference
- **System Preference**: Respects OS dark/light mode settings

### 2. Extension Management

- **Real-time Toggle**: Instant status updates with API sync
- **Filtering**: Dynamic filtering by extension status
- **Remove Functionality**: Confirmation dialog before deletion
- **Responsive Grid**: Adapts to different screen sizes

### 3. State Management

- **Pinia Store**: Centralized extension data
- **API Integration**: Handles all HTTP requests
- **Error Handling**: Graceful error states and user feedback
- **Loading States**: Visual feedback during API calls

## 📱 Responsive Design

The application is fully responsive with:

- **Mobile-first approach**
- **Flexible grid layouts**
- **Adaptive typography**
- **Touch-friendly interactive elements**

Breakpoints:

- **Mobile**: 375px
- **Tablet**: 768px
- **Desktop**: 1440px

## 🔄 Data Flow

1. **Initial Load**: App fetches extensions from API
2. **User Actions**: Toggle/remove triggers API calls
3. **State Update**: Pinia store updates local state
4. **UI Update**: Vue components reactively re-render
5. **Theme Changes**: Dark mode toggles update CSS classes

## 🚀 Deployment

### Frontend Deployment

1. Build the application: `npm run build`
2. Deploy the `dist/` folder to any static hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3

### Backend Deployment

1. Build the TypeScript: `npm run build`
2. Start the server: `npm start`
3. Deploy to:
   - Heroku
   - Railway
   - AWS EC2
   - DigitalOcean

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Frontend Mentor** for the design challenge
- **Vue.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Express.js** for the robust backend framework

## 📞 Support

For support, please open an issue in the GitHub repository or contact the maintainers.

---

**Built with ❤️ using Vue 3, TypeScript, and Node.js**
