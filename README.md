# Blog Management System

A full-stack blog management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication, role-based authorization, and complete CRUD operations.

## Project Overview

This is a professional blogging platform where users can create, read, update, and delete blog posts. The application includes user authentication, role-based access control (user/admin), and a modern responsive UI.

## Features

### User Features
- User registration and login with JWT authentication
- Create, edit, and delete own blog posts
- View all published blogs
- Search blogs by title or content
- Filter blogs by category
- View detailed blog posts
- Manage personal blog dashboard

### Admin Features
- All user features
- Edit and delete any blog post
- View dashboard with statistics
- View all registered users
- Monitor recent blogs

### Technical Features
- Secure password hashing with bcryptjs
- JWT-based authentication
- Protected routes (frontend and backend)
- Role-based authorization
- MongoDB database with Mongoose ODM
- RESTful API design
- Responsive UI design
- Error handling and validation
- CORS enabled

## Technologies

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- dotenv

### Frontend
- React.js
- Vite
- React Router
- Axios
- Context API
- CSS3

## Architecture

```
MERN Stack Application
├── Backend (Express.js API)
│   ├── Authentication & Authorization
│   ├── RESTful API Endpoints
│   └── MongoDB Database
└── Frontend (React SPA)
    ├── Context API (State Management)
    ├── Protected Routes
    └── Responsive UI
```

## Folder Structure

```
BLOG-MANAGEMENT-SYSTEM/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── blogController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Blog.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── blogRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── BlogList.jsx
│   │   │   ├── BlogDetails.jsx
│   │   │   ├── CreateBlog.jsx
│   │   │   ├── EditBlog.jsx
│   │   │   ├── MyBlogs.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── NotFound.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
└── API_DOCUMENTATION.md
```

## Database Models

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

### Blog Model
```javascript
{
  title: String (required),
  content: String (required),
  excerpt: String (required, max 200 chars),
  coverImage: String (default: placeholder),
  author: ObjectId (ref: 'User', required),
  category: String (enum: categories, required),
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Blogs
- `GET /api/blogs` - Get all blogs (public)
- `GET /api/blogs/:id` - Get single blog (public)
- `POST /api/blogs` - Create blog (protected)
- `PUT /api/blogs/:id` - Update blog (protected, owner/admin)
- `DELETE /api/blogs/:id` - Delete blog (protected, owner/admin)
- `GET /api/blogs/my/blogs` - Get user's own blogs (protected)

### Admin
- `GET /api/blogs/admin/users` - Get all users (admin only)
- `GET /api/blogs/admin/stats` - Get dashboard stats (admin only)

## Authentication Flow

1. User registers with name, email, and password
2. Password is hashed using bcryptjs before storing
3. User logs in with email and password
4. Backend verifies credentials and generates JWT token
5. Token is sent to frontend and stored in localStorage
6. Token is attached to subsequent API requests via Authorization header
7. Backend middleware verifies token for protected routes
8. Token is removed on logout

## Authorization Rules

### Public Access
- View all blogs
- View single blog
- Register
- Login

### Authenticated Users
- Create blogs
- View own blogs
- Edit own blogs
- Delete own blogs

### Admin Users
- All authenticated user permissions
- Edit any blog
- Delete any blog
- View dashboard statistics
- View all users

## Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB installed locally or MongoDB Atlas account
- npm or yarn package manager

### Backend Setup

1. Navigate to backend directory:
```bash
cd BLOG-MANAGEMENT-SYSTEM/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with the following variables:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blog-management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CLIENT_URL=http://localhost:5173
```

4. Start MongoDB service (if running locally):
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd BLOG-MANAGEMENT-SYSTEM/frontend
```

2. Install dependencies:
```bash
npm install
```

## How to Run

### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:5173

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

**Important:** Never commit the `.env` file to version control!

## Postman Testing

Import the Postman collection with these requests:

### Environment Variables
- `baseURL`: http://localhost:5000/api
- `token`: [Will be set after login]

### Test Flow

1. **Register User**
   - POST `{{baseURL}}/auth/register`
   - Body: `{ "name": "Test User", "email": "test@example.com", "password": "Password123" }`

2. **Login**
   - POST `{{baseURL}}/auth/login`
   - Body: `{ "email": "test@example.com", "password": "Password123" }`
   - Save the returned `token` to environment variables

3. **Create Blog**
   - POST `{{baseURL}}/blogs`
   - Headers: `Authorization: Bearer {{token}}`
   - Body: Blog data

4. **Get All Blogs**
   - GET `{{baseURL}}/blogs`

5. **Get Single Blog**
   - GET `{{baseURL}}/blogs/:id`

6. **Update Blog**
   - PUT `{{baseURL}}/blogs/:id`
   - Headers: `Authorization: Bearer {{token}}`

7. **Delete Blog**
   - DELETE `{{baseURL}}/blogs/:id`
   - Headers: `Authorization: Bearer {{token}}`

8. **Get My Blogs**
   - GET `{{baseURL}}/blogs/my/blogs`
   - Headers: `Authorization: Bearer {{token}}`

## Testing Checklist

- [x] User registration
- [x] User login with valid credentials
- [x] Login fails with invalid credentials
- [x] JWT token generation
- [x] Protected routes require authentication
- [x] User can create blog
- [x] User can view all blogs
- [x] User can view single blog
- [x] User can edit own blog
- [x] User cannot edit other user's blog
- [x] User can delete own blog
- [x] User cannot delete other user's blog
- [x] Admin can edit any blog
- [x] Admin can delete any blog
- [x] Search functionality
- [x] Category filter
- [x] Authentication persistence (refresh page)
- [x] Logout functionality
- [x] Responsive UI
- [x] MongoDB data persistence
- [x] No CORS errors
- [x] Proper error messages

## Creating Admin User

To create an admin user, you need to manually update the role in MongoDB:

### Using MongoDB Compass or Shell:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Or register normally and update via MongoDB:
1. Register a user through the app
2. Connect to MongoDB
3. Update the user's role from 'user' to 'admin'

## Screenshots Section

### Home Page
- Hero section with call-to-action
- Featured blogs display
- Responsive navbar

### Blog List
- Grid layout of blog cards
- Search functionality
- Category filter
- Blog metadata (author, date, tags)

### Blog Details
- Full blog content
- Edit/Delete buttons (for owner/admin)
- Author information
- Tags and category

### Create/Edit Blog
- Form with validation
- Title, excerpt, content fields
- Category selection
- Tags input
- Cover image URL

### My Blogs Dashboard
- Table view of user's blogs
- Quick actions (View, Edit, Delete)
- Empty state for no blogs

### Admin Dashboard
- Statistics cards (total users, total blogs)
- Recent blogs table
- All users table

### Authentication Pages
- Login form
- Registration form
- Error messages
- Loading states

## Future Improvements

- [ ] Image upload functionality (using Cloudinary or AWS S3)
- [ ] Rich text editor for blog content
- [ ] Comments system
- [ ] Like/favorite functionality
- [ ] User profiles with avatars
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Pagination for blog lists
- [ ] Social media sharing
- [ ] Blog draft system
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] SEO optimization
- [ ] Blog views counter

## Security Features

- Password hashing with bcryptjs (10 salt rounds)
- JWT token-based authentication
- Token expiration (30 days)
- Protected API routes
- Role-based authorization
- Input validation
- CORS configuration
- Environment variables for sensitive data
- No passwords in API responses

## Common Issues and Solutions

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGO_URI in .env file
- Verify network connectivity

### CORS Error
- Verify CLIENT_URL in backend .env matches frontend URL
- Check CORS configuration in server.js

### JWT Token Error
- Ensure token is being sent in Authorization header
- Verify JWT_SECRET matches between token generation and verification
- Check token expiration

### Port Already in Use
- Change PORT in .env file
- Kill process using the port: `npx kill-port 5000`

## Author

**Novexa Technologies**

Full Stack Development Task 10 - Blog Management System

---

## License

MIT License - Feel free to use this project for learning purposes.

---

## Support

For issues or questions, please create an issue in the repository.
