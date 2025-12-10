# Note Taking Application

A full-stack note-taking application built with Next.js and Django, featuring rich text editing, category management, and secure authentication.

## Tech Stack

### Frontend
- **Next.js 16.0.8** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **TipTap** - Rich text editor framework
- **Zustand** - Lightweight state management
- **DOMPurify** - XSS protection for HTML content

### Backend
- **Python 3.x**
- **Django 5.0.6** - Web framework
- **Django REST Framework 3.14.0** - REST API toolkit
- **djangorestframework-simplejwt 5.3.1** - JWT authentication
- **django-cors-headers 4.3.1** - CORS handling
- **python-decouple 3.8** - Environment variable management

## Project Structure

```
monorepo-notetaking/
├── frontend/                 # Next.js application
│   ├── app/
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts
│   │   ├── stores/         # Zustand stores
│   │   ├── utils/          # Utility functions
│   │   └── ...
│   └── package.json
├── backend/                 # Django application
│   ├── accounts/           # Authentication module
│   ├── notes/              # Notes module
│   ├── config/             # Django settings
│   └── requirements.txt
└── README.md
```

## Development Workflow

### Phase 1: Frontend Foundation
The project began with frontend development:
1. **Login System** - Implemented user authentication UI with login and registration forms
2. **Dashboard** - Created the main dashboard interface with static data using Zustand's `contentStore`
3. **Note Editor** - Integrated TipTap rich text editor for note creation and editing

### Phase 2: Backend Development
Backend implementation followed:
1. **Notes Module** - Created Django models, serializers, and viewsets for notes and categories
2. **Admin Dashboard** - Set up Django admin interface for content management
3. **Authentication Module** - Implemented JWT-based authentication with:
   - User registration and login endpoints
   - Token generation and refresh
   - Cookie-based token storage (HTTP-only cookies)
   - Custom middleware for JWT cookie authentication

### Phase 3: Security Enhancements
Security improvements were implemented using AI assistance (Cursor + Context7):
- **Password Security**: Enhanced password validation with complexity requirements
- **Rate Limiting**: Implemented throttling for authentication endpoints (5 requests/minute)
- **Structured Logging**: Added comprehensive logging for security events
- **Secure Error Handling**: Custom exception handler that doesn't expose sensitive information
- **Security Headers**: Configured HSTS, XSS protection, and content type sniffing prevention

### Phase 4: Integration
Backend and frontend were connected:
1. **API Integration** - Connected frontend to Django REST API endpoints
2. **Authentication Flow** - Implemented cookie-based authentication with automatic token refresh
3. **Data Synchronization** - Replaced static contentStore with dynamic API calls
4. **Auto-save Feature** - Implemented debounced auto-save (500ms delay) similar to Google Docs
5. **Minor Adjustments** - UI/UX improvements and bug fixes

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- HTTP-only cookie storage for tokens
- Automatic token refresh
- Protected routes

### Notes Management
- Create, read, update, and delete notes
- Rich text editing with TipTap
- Category organization
- Auto-save functionality (500ms debounce)
- Real-time save status indicators

### Categories
- Pre-defined categories with custom styling
- Category-based note filtering
- Visual category indicators

### Security
- Password complexity validation
- Rate limiting on authentication endpoints
- Structured security logging
- Secure error handling
- CSRF protection for API routes

## Security Features

- **Password Requirements**: Minimum 8 characters with uppercase, lowercase, numbers, and special characters
- **Rate Limiting**: 5 requests/minute for auth endpoints, 100/hour for anonymous users, 1000/hour for authenticated users
- **Security Logging**: All authentication attempts and sensitive operations are logged
- **Secure Headers**: HSTS, XSS protection, content type sniffing prevention
- **JWT Security**: Token rotation, blacklisting, and automatic expiration

## Future Enhancements

The following features were considered but not implemented:

1. **NextAuth.js Integration** - Replace custom authentication with NextAuth.js for better OAuth support and session management
2. **AWS S3 Storage** - Store note content and attachments in AWS S3 for scalable file storage
3. **Real-time Collaboration** - Implement WebSockets for collaborative editing, allowing multiple users to edit the same document simultaneously
4. **End-to-End Testing** - Implement automated E2E testing with Cypress or Playwright to test critical user flows such as authentication, note creation, editing, and deletion workflows

## Setup Instructions

### Prerequisites
- Node.js 20+ and npm
- Python 3.x and pip
- SQLite (default) or PostgreSQL

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

**Backend** (`.env`):
```
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

**Frontend** (`.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/me/` - Get current user
- `POST /api/auth/refresh/` - Refresh access token

### Notes
- `GET /api/notes/` - List user's notes (paginated)
- `POST /api/notes/` - Create a new note
- `GET /api/notes/{id}/` - Get note details
- `PUT /api/notes/{id}/` - Update note
- `DELETE /api/notes/{id}/` - Delete note

### Categories
- `GET /api/categories/` - List all categories (paginated)

## API Documentation

The API is fully documented using Swagger (OpenAPI specification). You can access the interactive documentation at:

- **Swagger UI**: `http://localhost:8000/swagger/` - Interactive API documentation with try-it-out functionality
- **OpenAPI Schema**: `http://localhost:8000/swagger.json` - JSON schema for API clients

Note: OpenAPI is a standard API documentation format (formerly known as Swagger). It has no relation to OpenAI.

The documentation includes:
- All available endpoints
- Request/response schemas
- Authentication requirements
- Query parameters
- Example requests and responses

To authenticate in Swagger UI, use the "Authorize" button and enter your JWT token in the format: `Bearer {your_token}`

## AI Tools

This project leveraged several AI-powered development tools to enhance productivity and code quality:

### Cursor
- **Tab Completion**: Used for intelligent code completion and suggestions throughout development
- **Bug Detection**: Assisted in identifying and fixing bugs during the development process
- **Code Generation**: Helped generate boilerplate code and common patterns

### Context7
- **Component Development**: Used to create specific components like `CategorySelector` with proper documentation and best practices
- **Library Integration**: Assisted with understanding and implementing third-party libraries (TipTap, Zustand, etc.)
- **API Documentation**: Helped navigate and implement features from library documentation

### Claude Code
- **Security Auditing**: Analyzed the backend codebase to identify security vulnerabilities and potential issues
- **Security Improvements**: Implemented security enhancements including:
  - Password validation improvements
  - Rate limiting and throttling
  - Structured logging for security events
  - Secure error handling
  - Security headers configuration
- **Reliability Enhancements**: Improved code reliability and error handling patterns
- **Critical Logic Testing**: Created tests for the most critical parts of the application, focusing on:
  - Authentication flows
  - Authorization checks
  - Data validation
  - Security-sensitive operations

## Testing

The project includes testing infrastructure for both frontend and backend, focusing on critical application logic and user flows.

### Backend Testing

Backend tests are written using Django's testing framework and Django REST Framework's `APIClient`:

- **Authentication Tests** (`accounts/tests.py`):
  - Login flow validation
  - Token generation and cookie setting
  - Response structure verification
  
- **Notes Tests** (`notes/tests.py`):
  - Note creation workflow
  - User association validation
  - Category assignment verification
  - Data persistence checks

Tests can be run with:
```bash
cd backend
python manage.py test
```

### Frontend Testing

Frontend tests use **Vitest** with **React Testing Library** and **jsdom** for component testing:

- **Component Tests**:
  - `CardNote.test.tsx` - Tests note card rendering, content display, and navigation
  - `page.test.tsx` - Tests dashboard page rendering, note listing, and loading states
  
- **Testing Setup**:
  - Vitest configuration with React plugin
  - jsdom environment for DOM simulation
  - Mocked Next.js navigation hooks
  - Mocked Zustand stores for state management

Tests can be run with:
```bash
cd frontend
npm test
```

### Test Coverage

Current test coverage focuses on:
- **Critical user flows**: Authentication and note creation
- **Component rendering**: UI components display correctly
- **User interactions**: Navigation and state management
- **Data validation**: Backend serializers and models

The testing suite is designed to catch regressions in core functionality and ensure reliability of the most critical application features.

## License

This project is private and proprietary.

## Development Notes

- The project uses a monorepo structure with separate frontend and backend directories
- Authentication uses JWT tokens stored in HTTP-only cookies for enhanced security
- The frontend implements auto-save functionality with a 500ms debounce to reduce API calls
- All API responses follow RESTful conventions with pagination support
- Error handling is centralized and doesn't expose sensitive information in production
