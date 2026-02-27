# Todo App Backend API

Backend API for the Todo application with JWT authentication and PostgreSQL database.

## Features

- JWT-based authentication
- User registration and login
- Protected todo CRUD operations
- PostgreSQL database with Sequelize ORM
- Input validation with express-validator
- CORS enabled for frontend communication

## Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and set your database connection and JWT secret:
```
DATABASE_URL=postgresql://user:password@localhost:5432/todoapp
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
PORT=3001
NODE_ENV=development
```

3. Create PostgreSQL database:
```bash
createdb todoapp
```

4. Start development server:
```bash
npm run dev
```

The server will automatically sync database models and start on http://localhost:3001

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user
  - Body: `{ username, email, password }`
  - Response: `{ token, user: { id, username, email } }`

- `POST /api/auth/login` - Login user
  - Body: `{ username, password }`
  - Response: `{ token, user: { id, username, email } }`

### Todos (Protected - requires JWT token)

- `GET /api/todos` - Get all user's todos
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ todos: [...] }`

- `POST /api/todos` - Create new todo
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ text }`
  - Response: `{ todo: {...} }`

- `PUT /api/todos/:id` - Update todo text
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ text }`
  - Response: `{ todo: {...} }`

- `PATCH /api/todos/:id/toggle` - Toggle todo completion
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ todo: {...} }`

- `DELETE /api/todos/:id` - Delete todo
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ message: 'Todo deleted' }`

### Health Check

- `GET /health` - Server health status
  - Response: `{ status: 'ok', timestamp: '...' }`

## Development

```bash
# Run with auto-reload
npm run dev

# Build TypeScript
npm run build

# Run production build
npm start
```

## Database Models

### Users
- id (PRIMARY KEY)
- username (UNIQUE)
- email (UNIQUE)
- password_hash
- created_at

### Todos
- id (PRIMARY KEY)
- user_id (FOREIGN KEY -> users.id)
- text
- completed
- created_at
- updated_at

## Security

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens for authentication
- Input validation on all routes
- CORS configured for frontend origin
- SQL injection protection via Sequelize ORM
- Authorization checks on all todo operations
