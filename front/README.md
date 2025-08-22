# Neel Practical Front - Simplified React Application

A streamlined React application focused on essential user management and product operations, built with modern web technologies.

## 🚀 Features

### Authentication & User Management
- **User Login/Registration**: Secure authentication system
- **Forgot Password**: Password recovery with OTP verification
- **Password Reset**: Secure password reset functionality
- **Profile Management**: Edit user profile information
- **Change Password**: Update user passwords securely

### Admin Operations
- **Admin User CRUD**: Complete Create, Read, Update, Delete operations for admin users
- **User Status Management**: Activate/deactivate admin users
- **Role-based Access Control**: Permission-based system access

### Product Management
- **Product CRUD**: Full product lifecycle management
- **Product Listing**: Paginated product display with search and filtering
- **Product Status Control**: Activate/deactivate products
- **Inventory Management**: Track product stock levels

## 🛠️ Technology Stack

### Frontend Framework
- **React 19.1.1**: Latest React with modern features
- **React Router 7.8.0**: Client-side routing
- **React Bootstrap 2.10.10**: UI component library

### State Management
- **Redux Toolkit 2.8.2**: Modern Redux with simplified syntax
- **Redux Persist 6.0.0**: Persistent state storage
- **React Redux 9.2.0**: React bindings for Redux

### Data Fetching
- **React Query (TanStack Query) 5.84.1**: Server state management
- **Axios 1.11.0**: HTTP client for API calls

### Form Management
- **Formik 2.4.6**: Form handling and validation
- **Yup 1.7.0**: Schema validation

### Styling
- **Sass 1.90.0**: CSS preprocessor
- **Bootstrap 5.3.7**: Responsive CSS framework
- **Styled Components 6.1.19**: CSS-in-JS styling

### Development Tools
- **ESLint 8.57.1**: Code linting
- **Prettier 3.6.2**: Code formatting
- **pnpm**: Fast package manager

## 📁 Project Structure

```
src/
├── api/                          # API service layer
│   ├── AdminAuthService.js      # Authentication services
│   ├── AdminUserService.js      # Admin user management
│   ├── ProductService.js        # Product operations
│   ├── UserService.js           # User profile services
│   └── index.js                 # API exports
├── assets/                       # Static assets
│   ├── images/                  # Image files
│   ├── fonts/                   # Font files
│   └── scss/                    # Stylesheets
├── common/                       # Shared components
│   ├── components/              # Reusable UI components
│   │   ├── Loader.js           # Loading spinner
│   │   ├── NoInternet.js       # Offline indicator
│   │   ├── PageNotFound.js     # 404 page
│   │   ├── TNButton.js         # Custom button component
│   │   ├── TNTable.js          # Custom table component
│   │   └── index.js            # Component exports
│   └── layouts/                 # Layout components
│       ├── Header/              # Application header
│       ├── Sidebar/             # Navigation sidebar
│       ├── Footer/              # Application footer
│       └── PrivateRoute.js      # Protected route wrapper
├── config/                       # Configuration files
│   ├── routes.js                # Route constants
│   └── index.js                 # App configuration
├── hooks/                        # Custom React hooks
│   ├── useRQAdmin.js            # Admin operation hooks
│   ├── useRQAuthUser.js         # Authentication hooks
│   ├── useRQProduct.js          # Product operation hooks
│   ├── useRQUser.js             # User profile hooks
│   └── index.js                 # Hook exports
├── libs/                         # Utility libraries
│   ├── HttpClient.js            # HTTP client configuration
│   └── reportWebVitals.js       # Performance monitoring
├── pages/                        # Application pages
│   ├── Accounts/                # User account pages
│   │   ├── ChangePassword/      # Password change
│   │   └── EditProfile/         # Profile editing
│   ├── Auth/                    # Authentication pages
│   │   ├── Login/               # User login
│   │   ├── ForgetPassword/      # Password recovery
│   │   ├── OtpVerificationPage/ # OTP verification
│   │   ├── ResetPasswordPage/   # Password reset
│   │   └── SetPassword/         # Password setup
│   ├── Dashboard/                # Main dashboard
│   └── Masters/                  # Master data management
│       ├── Admin/                # Admin user management
│       │   ├── ListAdminPage.js # Admin listing
│       │   ├── AddAdminPage.js  # Add admin user
│       │   ├── EditAdminPage.js # Edit admin user
│       │   ├── ViewAdminPage.js # View admin details
│       │   └── AdminRoutes.js   # Admin routing
│       └── Product/              # Product management
│           ├── ListProductPage.js # Product listing
│           ├── AddProductPage.js  # Add product
│           ├── EditProductPage.js # Edit product
│           ├── ViewProductPage.js # View product details
│           └── ProductRoutes.js   # Product routing
├── routes/                        # Routing configuration
│   ├── index.js                  # Main route definitions
│   ├── PrivateRoute.js           # Protected routes
│   └── PublicRoute.js            # Public routes
├── store/                         # Redux store
│   ├── features/                 # Redux slices
│   │   ├── authSlice.js         # Authentication state
│   │   ├── chatSlice.js         # Chat functionality
│   │   ├── loaderSlice.js       # Loading states
│   │   └── settingSlice.js      # App settings
│   └── index.js                  # Store configuration
├── App.js                         # Main application component
└── index.js                       # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- **Node.js**: Version 18 or higher
- **pnpm**: Fast package manager (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd front
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_BASE_URL=your_api_base_url
   REACT_APP_ENVIRONMENT=development
   ```

4. **Start development server**
   ```bash
   pnpm start
   # or
   npm start
   ```

5. **Build for production**
   ```bash
   pnpm build
   # or
   npm run build
   ```

## 🔧 Available Scripts

- **`pnpm start`**: Start development server
- **`pnpm start:local`**: Start with local environment
- **`pnpm build`**: Build for production
- **`pnpm test`**: Run test suite
- **`pnpm lint`**: Run ESLint
- **`pnpm lint:fix`**: Fix ESLint errors automatically
- **`pnpm format`**: Format code with Prettier

## 🌐 Application Routes

### Public Routes
- `/` - Login page (default)
- `/login` - User authentication
- `/forget-password` - Password recovery
- `/otp-verification` - OTP verification
- `/reset-password` - Password reset
- `/set-password/:user_id` - Set new password

### Protected Routes
- `/dashboard` - Main dashboard
- `/edit-profile` - Edit user profile
- `/change-password` - Change user password

### Admin Routes
- `/admin/list` - List admin users
- `/admin/user/add` - Add new admin user
- `/admin/user/edit/:user_id` - Edit admin user
- `/admin/user/view/:user_id` - View admin user details

### Product Routes
- `/products/list` - List all products
- `/products/add` - Add new product
- `/products/edit/:product_id` - Edit product
- `/products/view/:product_id` - View product details

## 🔐 Authentication Flow

1. **Login**: User enters credentials
2. **Validation**: Form validation with Yup
3. **API Call**: Authentication request to backend
4. **Token Storage**: JWT token stored in Redux and localStorage
5. **Route Protection**: Private routes require valid token
6. **Auto-logout**: Token expiration handling

## 📊 State Management

### Redux Store Structure
- **authSlice**: User authentication state
- **loaderSlice**: Application loading states
- **settingSlice**: Application settings
- **chatSlice**: Chat functionality (if enabled)

### React Query Integration
- **Server State**: API data caching and synchronization
- **Optimistic Updates**: Immediate UI updates
- **Error Handling**: Centralized error management
- **Background Refetching**: Automatic data updates

## 🎨 Styling & UI

### Design System
- **Bootstrap 5**: Responsive grid and components
- **Custom SCSS**: Modular styling architecture
- **Component Library**: Reusable UI components
- **Responsive Design**: Mobile-first approach

### Key Components
- **TNButton**: Custom button with variants
- **TNTable**: Enhanced table with sorting/filtering
- **Loader**: Loading states and spinners
- **Form Components**: Validated form inputs

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Route Protection**: Private route guards
- **Input Validation**: Form and API input sanitization
- **XSS Protection**: React's built-in XSS prevention
- **CSRF Protection**: Token-based CSRF mitigation

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Breakpoint System**: Bootstrap responsive breakpoints
- **Touch-Friendly**: Mobile-optimized interactions
- **Progressive Enhancement**: Core functionality on all devices

## 🧪 Testing

### Test Commands
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Generate coverage report
pnpm test --coverage
```

### Testing Strategy
- **Unit Tests**: Component and utility testing
- **Integration Tests**: API and state management
- **E2E Tests**: User workflow testing (if configured)

## 🚀 Deployment

### Build Process
1. **Linting**: Code quality checks
2. **Building**: Production bundle creation
3. **Optimization**: Code splitting and minification
4. **Asset Optimization**: Image and font optimization

### Deployment Options
- **Static Hosting**: Netlify, Vercel, AWS S3
- **Container**: Docker containerization
- **Server**: Traditional web server deployment

## 🔧 Configuration

### Environment Variables
- **API Configuration**: Backend service URLs
- **Feature Flags**: Enable/disable features
- **Analytics**: Tracking and monitoring setup
- **Debug Mode**: Development debugging options

### Build Configuration
- **Webpack**: Custom build optimizations
- **Babel**: JavaScript transpilation
- **PostCSS**: CSS processing and optimization

## 📈 Performance

### Optimization Features
- **Code Splitting**: Lazy loading of routes
- **Bundle Analysis**: Webpack bundle optimization
- **Image Optimization**: Responsive images and lazy loading
- **Caching**: React Query caching strategies

### Monitoring
- **Web Vitals**: Core web vitals tracking
- **Performance Metrics**: Load time and interaction metrics
- **Error Tracking**: Error monitoring and reporting

## 🤝 Contributing

### Development Workflow
1. **Fork** the repository
2. **Create** feature branch
3. **Implement** changes with tests
4. **Submit** pull request
5. **Code Review** and approval
6. **Merge** to main branch

### Code Standards
- **ESLint**: Code quality enforcement
- **Prettier**: Code formatting
- **TypeScript**: Type safety (if enabled)
- **Testing**: Test coverage requirements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation
- **API Documentation**: Backend API specifications
- **Component Library**: UI component usage
- **Architecture Guide**: System design overview

### Getting Help
- **Issues**: GitHub issue tracker
- **Discussions**: Community discussions
- **Wiki**: Project documentation
- **Email**: Direct support contact

## 🔄 Changelog

### Version 1.0.0
- Initial release with core functionality
- User authentication and management
- Product CRUD operations
- Admin user management
- Responsive design implementation

### Recent Updates
- Removed unnecessary modules and dependencies
- Streamlined API structure
- Enhanced product management features
- Improved code organization and maintainability

---

**Built with ❤️ using React and modern web technologies**
