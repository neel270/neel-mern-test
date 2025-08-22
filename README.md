# Neel MERN Test Project

A full-stack MERN (MongoDB, Express.js, React, Node.js) application with modern development practices and comprehensive tooling.

## 🚀 Features

### Frontend (React)
- **Modern React 19** with latest features and hooks
- **Redux Toolkit** for state management
- **React Query (TanStack Query)** for server state management
- **React Router v7** for navigation
- **Bootstrap 5** and **React Bootstrap** for UI components
- **Formik + Yup** for form handling and validation
- **Styled Components** for CSS-in-JS styling
- **SASS** support for advanced styling
- **FontAwesome** icons
- **React Toastify** for notifications
- **React Confirm Alert** for confirmations
- **React DatePicker** for date inputs
- **React Select** for enhanced select inputs
- **ESLint + Prettier** for code quality and formatting

### Backend (Node.js/Express)
- **Express.js 5** framework
- **MongoDB** with **Mongoose** ODM
- **JWT** authentication with **jsonwebtoken**
- **Password hashing** with **bcryptjs**
- **File uploads** with **multer**
- **Input validation** with **Joi** and **express-validation**
- **CORS** support
- **Morgan** for HTTP request logging
- **Environment variables** with **dotenv**
- **ESLint + Prettier** for code quality

## 📁 Project Structure

```
neel-mern-test/
├── front/                 # React frontend application
│   ├── public/           # Static files
│   ├── src/              # Source code
│   ├── package.json      # Frontend dependencies
│   └── README.md         # Frontend specific docs
├── server/               # Node.js backend application
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── helpers/          # Utility functions
│   ├── middleware/       # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── scripts/          # Utility scripts
│   ├── service/          # Business logic
│   ├── uploads/          # File uploads directory
│   ├── validations/      # Input validation schemas
│   ├── app.js            # Express app configuration
│   ├── server.js         # Server entry point
│   └── package.json      # Backend dependencies
├── .gitignore            # Git ignore rules
└── README.md             # Project documentation
```

## 🛠️ Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **pnpm** (recommended) or npm
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd neel-mern-test
```

### 2. Install Dependencies

#### Frontend
```bash
cd front
pnpm install
```

#### Backend
```bash
cd ../server
pnpm install
```

### 3. Environment Setup

#### Backend Environment Variables
Create a `.env` file in the `server/` directory:

```bash
cd server
cp env.example .env
```

Add the following variables to your `.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/neel-mern-test
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/neel-mern-test

# JWT Configuration
JWT_ACCESS_TOKEN_SECRET=your-super-secret-jwt-access-key
JWT_REFRESH_TOKEN_SECRET=your-super-secret-jwt-refresh-key
JWT_ACCESS_TOKEN_EXPIRY=15m
JWT_REFRESH_TOKEN_EXPIRY=7d

# Application Configuration
APP_DOMAIN=localhost
HOST_URL_PREFIX=http://localhost:3000

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# CORS
CORS_ORIGIN=http://localhost:3000
```

#### Frontend Environment Variables
Create a `.env` file in the `front/` directory:

```bash
cd front
cp env.example .env
```

Add the following variables:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_WEB_URL=http://localhost:3000
REACT_APP_ENV=development

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_LOGGING=true
```

### 4. Start the Development Servers

#### Start Backend Server
```bash
cd server
pnpm start
```

The backend server will start on `http://localhost:3000`

#### Start Frontend Development Server
```bash
cd front
pnpm start
```

The React app will open in your browser at `http://localhost:3000`

## 📝 Available Scripts

### Frontend Scripts
```bash
cd front

# Development
pnpm start          # Start development server
pnpm start:local    # Start with local environment

# Build
pnpm build          # Build for production
pnpm prebuild       # Run linting before build

# Testing
pnpm test           # Run tests

# Code Quality
pnpm lint           # Run ESLint
pnpm lint:fix       # Fix ESLint issues
pnpm format         # Format code with Prettier
```

### Backend Scripts
```bash
cd server

# Development
pnpm start          # Start with nodemon

# Code Quality
pnpm lint           # Run ESLint
pnpm lint:fix       # Fix ESLint issues
pnpm format         # Format code with Prettier
```

## 🗄️ Database Setup

### Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Create a database named `neel-mern-test`

### MongoDB Atlas (Cloud)
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in your `.env` file

## 🔧 Development Tools

### Code Quality
- **ESLint**: JavaScript/React linting
- **Prettier**: Code formatting
- **EditorConfig**: Consistent coding style

### Package Management
- **pnpm**: Fast, disk space efficient package manager
- **only-allow**: Enforces pnpm usage

### Development Server
- **nodemon**: Auto-restart server on file changes
- **React Scripts**: Create React App scripts

## 📱 API Endpoints

The backend provides RESTful API endpoints. Check the `server/routes/` directory for available routes.

### Base URL
```
http://localhost:3000/api
```

### Common Endpoints
- `POST /auth/login` - User authentication
- `POST /auth/register` - User registration
- `GET /users` - Get users (protected)
- `POST /upload` - File upload (protected)

## 🚀 Deployment

### Frontend Deployment
```bash
cd front
pnpm build
```

The build files will be in the `build/` directory, ready for deployment to:
- Vercel
- Netlify
- AWS S3
- Any static hosting service

### Backend Deployment
```bash
cd server
pnpm start
```

Deploy to:
- Heroku
- DigitalOcean
- AWS EC2
- Railway
- Render

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Contact the development team

## 🔄 Updates and Maintenance

- Keep dependencies updated regularly
- Monitor security vulnerabilities
- Follow Node.js LTS releases
- Update React to latest stable versions

---

**Happy Coding! 🎉**
