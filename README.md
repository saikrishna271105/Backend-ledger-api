# Backend Ledger API

A backend practice project built with **Node.js, Express.js, and MongoDB**. This project focuses on building REST APIs and understanding backend concepts such as authentication, database relationships, account management, and ledger data.

## Features

- User registration and authentication
- Password hashing using bcryptjs
- JWT-based authentication
- MongoDB data modelling using Mongoose
- Account model associated with a user
- Account status management (`ACTIVE`, `FROZEN`, `CLOSED`)
- Ledger model for account-related records
- REST API architecture using Express.js

## Tech Stack

- **Runtime:** Node.js
- **Backend:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcryptjs

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

Use the exact environment variable names expected by the application.

### 4. Run the application

For development, if the project has a `dev` script:

```bash
npm run dev
```

Alternatively, use the start script defined in `package.json`:

```bash
npm start
```

## Project Structure

The actual structure may differ depending on the organisation of the codebase.

```text
Backend-Ledger/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── app.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

Document the actual endpoints implemented in your application.

| Module | Method | Endpoint | Description |
|---|---|---|---|
| Authentication | POST | `/your-register-route` | Register a user |
| Authentication | POST | `/your-login-route` | Authenticate a user |
| Accounts | POST | `/your-account-route` | Create an account |
| Accounts | GET | `/your-account-route` | Retrieve account details |
| Ledger | GET/POST | `/your-ledger-route` | Retrieve or create ledger records |

Protected routes require valid authentication according to the application's implementation.

## Concepts Practised

- REST API development
- Node.js and Express.js fundamentals
- MongoDB and Mongoose schemas
- Database relationships using ObjectIds
- Password hashing
- JWT generation and verification
- Authentication middleware
- Backend project architecture
- Separation of routes, controllers, models, and business logic

## Future Improvements

- Add automated API testing
- Improve request validation and error handling
- Add API documentation using Swagger
- Implement pagination and filtering
- Improve transaction consistency and concurrency handling

## Learning Note

This project was developed as a hands-on backend practice project to strengthen knowledge of Node.js, Express.js, MongoDB, authentication, and backend development.
