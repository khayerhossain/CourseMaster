# CourseMaster - EdTech Platform

A modern, full-stack EdTech platform built with Next.js, Express, MongoDB, and TailwindCSS.

## 🚀 Features

- **Landing Page** - 10 comprehensive sections including hero, stats, features, popular courses, categories, testimonials, how it works, FAQ, and CTA
- **Glass Morphism UI** - Modern transparent glass effects throughout the application
- **Smooth Animations** - Fade-in, slide-in, and floating animations for enhanced UX
- **User Authentication** - Login and registration (no route protection yet)
- **Course Management** - Browse, search, filter, and sort courses with real data
- **Course Details** - Detailed course pages with syllabus and lessons
- **Subscription System** - Pricing plans with subscription functionality
- **AI Chatbot** - Interactive chatbot assistant for user support
- **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- **Context API** - State management using React Context API
- **Seed Data** - Pre-populated course data for testing

## 🛠 Tech Stack

### Frontend
- Next.js 16 (App Router)
- React 19
- TailwindCSS 4
- Context API for state management

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## 📁 Project Structure

```
my-app/
├── app/
│   ├── (landing)/
│   │   └── page.jsx          # Landing page
│   ├── login/
│   │   └── page.jsx          # Login page
│   ├── register/
│   │   └── page.jsx          # Register page
│   ├── courses/
│   │   └── page.jsx          # Courses listing
│   ├── course/
│   │   └── [id]/
│   │       └── page.jsx      # Course details
│   ├── subscription/
│   │   └── page.jsx          # Subscription page
│   ├── context/
│   │   ├── AuthContext.jsx   # Auth state management
│   │   └── CourseContext.jsx # Course state management
│   ├── layout.jsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.jsx            # Navigation component
│   └── Footer.jsx            # Footer component
├── backend/
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js       # User model
│   │   │   └── Course.js     # Course model
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── courseController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── courseRoutes.js
│   │   └── app.js            # Express app setup
│   └── server.js             # Server entry point
└── package.json
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/coursemaster
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Start MongoDB**

   Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in your `.env` file.

5. **Seed the database with sample courses** (optional but recommended):
   ```bash
   npm run seed
   ```
   This will populate your database with 8 sample courses.

6. **Start the backend server**

   In one terminal:
   ```bash
   npm run server
   ```
   The server will run on `http://localhost:5000`

7. **Start the Next.js development server**

   In another terminal:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create a new course (temporary open access)

## 🎨 Pages

- `/` - Landing page with 10 sections (Hero, Stats, Features, Popular Courses, Categories, Testimonials, How It Works, FAQ, CTA)
- `/login` - Login page with glass morphism design
- `/register` - Registration page with glass morphism design
- `/courses` - Courses listing with search, filter, and sort (real data from database)
- `/course/[id]` - Course details page with full syllabus
- `/subscription` - Subscription plans page with pricing cards

## ✨ UI Features

- **Glass Morphism**: Transparent glass effects with backdrop blur
- **Animations**: Smooth fade-in, slide-in, and floating animations
- **Gradient Backgrounds**: Beautiful gradient color schemes
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **AI Chatbot**: Interactive chatbot available on all pages
- **Modern Typography**: Gradient text effects and clean fonts

## 🔐 Authentication

Currently, authentication is implemented but route protection is not enabled. Users can:
- Register new accounts
- Login to existing accounts
- Access all pages without authentication

## 📝 Notes

- Password hashing is done using bcryptjs
- JWT tokens are stored in localStorage
- Course creation endpoint is open for testing (no authentication required)
- All styling uses TailwindCSS with a modern, clean design

## 🚧 Future Enhancements

- Add route protection
- Implement payment integration
- Add course enrollment functionality
- Add user dashboard
- Implement course progress tracking
- Add instructor dashboard
- Add course reviews and ratings

## 📄 License

This project is for educational purposes.
