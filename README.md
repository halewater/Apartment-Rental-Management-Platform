# Apartment Rental System

A full-stack Apartment rental application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). 
The application provides a platform for property discovery, rental management, and role-based interactions between landlords and tenants.

## Features

### Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Role-based access control for landlords and tenants.
- Protected routes and API endpoints.

### Property Management
- Property listing and management.
- Property search and filtering.
- Property details and interaction.
- Landlord-specific property management.

### Frontend
- Responsive React user interface.
- Material UI (MUI) components.
- Client-side routing using React Router.
- API communication with the backend.

### Backend
- RESTful API architecture.
- Express.js middleware.
- MongoDB database integration using Mongoose.
- JWT verification and authorization.
- Centralized error handling.

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | JavaScript runtime |
| Material UI | UI component library |
| React Router | Frontend routing |
| Axios | HTTP requests |
| JWT | Authentication |


## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd House-Rental-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create the frontend `.env` file if required and configure the backend API URL.

Start the frontend:

```bash
npm run dev
```

The frontend and backend should now be running independently.

## Environment Variables

The application requires environment variables for database connectivity, authentication, and API configuration.

Refer to the `.env.example` files in the respective directories to configure your local environment.

**Note:** Actual `.env` files containing credentials and secrets are excluded from version control.

## Running the Application

1. Start the MongoDB database.
2. Start the backend server.
3. Start the frontend development server.
4. Open the frontend URL displayed in the terminal.

## Accounts
I made 4 accounts 
Arjun arjun@gmail.com, role-tenant
Veena veena@gmail.com, role-landlord
Rahul rahul@gmail.com, role-landlord
Akshay akshay@gmail.com,role-tenant 
