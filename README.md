# Node.js Feature-Based Architecture (DDD)

## Structure

```
src/
├── features/              # Feature modules
│   ├── users/
│   │   ├── domain/       # Business logic & entities
│   │   ├── application/  # Use cases
│   │   ├── infrastructure/ # Data access
│   │   └── presentation/ # Controllers & routes
│   └── products/
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       └── presentation/
├── shared/               # Shared utilities
│   ├── middleware/
│   └── utils/
├── config/              # Configuration
├── app.js              # Express setup
└── server.js           # Entry point
```

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## API Endpoints

- POST /api/users - Create user
- GET /api/users - Get all users
- POST /api/products - Create product
- GET /api/products - Get all products
