# Cloud Demo - Frontend

React frontend for Cloud Demo application with Tasks and Users management.

## Tech Stack

- React 18
- TypeScript
- Material-UI (MUI) v5
- React Router v6
- Axios

## Prerequisites

- Node.js 18+
- npm

## Local Setup

### 1. Start Backend

Make sure the backend Gateway is running on `http://localhost:8080`.

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm start
```

App will open at `http://localhost:3000`.

## Available Scripts

```bash
npm start       # Start development server
npm run build   # Build for production
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_API_URL` | `http://localhost:8080` | Backend API URL |

For local development, the default value works with the backend Gateway.

## Docker Build

```bash
# Build image
docker build -t cloud-fe-sample .

# Run container
docker run -p 80:80 cloud-fe-sample
```
