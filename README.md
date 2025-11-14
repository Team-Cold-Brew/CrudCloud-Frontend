# CrudCloud Frontend

Modern React + TailwindCSS dashboard for managing cloud databases.

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Navigation
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Zustand** - State management

## Features

- 🔐 Authentication with JWT
- 📊 Dashboard with usage stats
- 🗄️ Database engine catalog
- 🚀 Database management (create, suspend, resume, delete)
- 🔑 Credential management with copy-to-clipboard
- 💳 Plan management and upgrades
- 📱 Responsive design
- 🌙 Dark mode support (ready)
- ♿ Accessibility features

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Card.jsx
│   │   ├── Toast.jsx
│   │   ├── Badge.jsx
│   │   └── Select.jsx
│   └── layout/          # Layout components
│       ├── Sidebar.jsx
│       ├── Navbar.jsx
│       ├── LayoutDashboard.jsx
│       └── navItems.js
├── pages/               # Page components
│   ├── LoginPage.jsx
│   ├── Dashboard.jsx
│   ├── AvailableEngines.jsx
│   ├── MyDatabases.jsx
│   ├── DatabaseDetail.jsx
│   └── MyPlan.jsx
├── context/            # React Context
│   └── AuthContext.jsx
├── utils/              # Utility functions
│   ├── api.js          # Axios HTTP client
│   └── helpers.js      # Helper functions
├── types/              # Constants and types
│   └── constants.js
├── styles/             # Global styles
│   └── globals.css
├── App.jsx             # Root component
└── main.jsx            # Entry point
```

## API Integration

The frontend is configured to connect to the backend API at `http://localhost:8080/api`. Update `VITE_API_URL` environment variable to change the API endpoint.

### Available Endpoints

**Authentication:**
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/profile` - Get profile

**Engines:**
- `GET /api/engines` - List available engines

**Databases:**
- `GET /api/databases` - List databases
- `POST /api/databases` - Create database
- `GET /api/databases/{id}` - Get database details
- `PUT /api/databases/{id}/suspend` - Suspend database
- `PUT /api/databases/{id}/resume` - Resume database
- `DELETE /api/databases/{id}` - Delete database
- `POST /api/databases/{id}/rotate-password` - Rotate password
- `GET /api/databases/{id}/credentials/pdf` - Download credentials

**Plans:**
- `GET /api/plans` - List plans
- `GET /api/plans/current` - Get current plan

## Color Palette

- Primary: `#6366F1`
- Success: `#16A34A`
- Error: `#DC2626`
- Warning: `#EA580C`
- Background: `#FAFAF9`

## Development Guidelines

### Components

- Use functional components with hooks
- Implement prop-based customization
- Add TypeScript interfaces for props
- Use Tailwind for styling
- Include accessibility attributes (ARIA labels, etc.)

### State Management

- Use React Context for global state (auth, theme)
- Use hooks for local component state
- Consider Zustand for complex state

### Error Handling

- Wrap API calls in try-catch
- Show user-friendly error messages
- Log errors to console in development

### Performance

- Lazy load routes
- Use React.memo for expensive components
- Implement code splitting with Vite

## Testing

Unit tests coming soon. Framework: Vitest + React Testing Library

## License

MIT
