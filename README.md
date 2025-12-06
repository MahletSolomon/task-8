# Job Portal - User Authentication

A Next.js application implementing user authentication with NextAuth.js, featuring signup, email verification, and login functionality.

## Features

- **User Signup**: Register new users with name, email, and password
- **Email Verification**: OTP-based email verification after signup
- **User Login**: Secure login with email and password using NextAuth.js
- **Session Management**: JWT-based session handling
- **Client-side Validation**: Form validation using React Hook Form

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Authentication**: NextAuth.js
- **Form Handling**: React Hook Form
- **Styling**: CSS Modules
- **API**: REST API integration with external backend

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Screenshots

### Signup Page
The signup page allows users to create a new account by providing their full name, email address, and password.

![Signup Page](./screenshots/signup.png)

### Email Verification Page
After signup, users receive an OTP code via email. They enter this 4-digit code to verify their email address.

![Verify Email Page](./screenshots/verify_email.png)

### Login Page
Existing users can log in using their email and password. Upon successful authentication, users are redirected to the home page.

![Login Page](./screenshots/login.png)

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/signup` | POST | Register a new user |
| `/verify-email` | POST | Verify email with OTP |
| `/login` | POST | Authenticate user |

## Project Structure

```
src/
├── app/
│   ├── api/auth/[...nextauth]/  # NextAuth API route
│   ├── login/                   # Login page
│   ├── signup/                  # Signup page
│   ├── verify-email/            # Email verification page
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Home page
├── styles/
│   └── auth.module.css          # Authentication styles
└── types/
    └── next-auth.d.ts           # NextAuth type declarations
```

## Security Features

- Passwords are never stored client-side
- Access tokens are stored securely in JWT sessions
- Form validation prevents malformed data submission
- Error messages don't reveal sensitive information
