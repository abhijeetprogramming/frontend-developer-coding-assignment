# User Management Dashboard

A modern, responsive User Management Dashboard built with React.js that allows users to view, search, filter, sort, add, edit, and delete users using the DummyJSON API.

![User Management Dashboard](https://img.shields.io/badge/React-19.2.5-blue) ![Vite](https://img.shields.io/badge/Vite-8.0.10-purple) ![React Router](https://img.shields.io/badge/React%20Router-6.x-red)

## 🚀 Features

### Core Features
- ✅ **User List View** - Display users in a clean, card-based layout
- ✅ **Search Functionality** - Search users by first name, last name, and email
- ✅ **Filter Options** - Filter users by gender and role
- ✅ **Sorting** - Sort users by name (A-Z / Z-A) and age (Low-High / High-Low)
- ✅ **Pagination** - Navigate through users with 10 users per page
- ✅ **Add User** - Create new users with comprehensive form validation
- ✅ **Edit User** - Update existing user information
- ✅ **Delete User** - Remove users with confirmation dialog
- ✅ **User Details Page** - View complete user information in a dedicated page

### Bonus Features
- ✅ **Toast Notifications** - Real-time feedback for user actions
- ✅ **Skeleton Loader** - Smooth loading states
- ✅ **Dark Mode** - Automatic dark mode support based on system preferences
- ✅ **Sticky Header** - Header stays visible while scrolling
- ✅ **Responsive Design** - Fully responsive across desktop, tablet, and mobile devices
- ✅ **Error Handling** - Comprehensive error states and retry mechanisms
- ✅ **Form Validation** - Client-side validation for all form fields

## 🛠️ Technology Stack

- **React.js** (v19.2.5) - UI library
- **React Router DOM** (v6.x) - Navigation and routing
- **Vite** (v8.0.10) - Build tool and development server
- **Vanilla CSS** - Styling (no UI libraries)
- **Fetch API** - HTTP requests
- **DummyJSON API** - Backend data source

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-developer-coding-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Features Breakdown

### Users List Page

**Display:**
- User avatar
- Full name
- Email address
- Phone number
- Company name
- Role badge
- Action buttons (View, Edit, Delete)

**Functionality:**
- Real-time search across name and email
- Filter by gender (Male/Female)
- Filter by role (dynamically populated)
- Sort by name alphabetically
- Sort by age numerically
- Pagination with page indicators

### User Details Page

**Sections:**
1. **Basic Information**
   - Profile image
   - Full name
   - Email
   - Phone
   - Age
   - Gender
   - Role

2. **Address Information**
   - Address line
   - City
   - State
   - Country
   - Postal code

3. **Company Information**
   - Company name
   - Department
   - Job title

4. **Additional Information**
   - Birth date
   - University
   - Blood group
   - Height & weight
   - Eye color

### Add/Edit User Modal

**Form Fields:**
- First Name (required)
- Last Name (required)
- Email (required, validated)
- Phone (required)
- Age (required, 1-120)
- Gender (required, dropdown)
- Role (required)
- Profile Image URL (optional)
- Address Line
- City
- State
- Country
- Company Name
- Department
- Title

**Validation:**
- Required field validation
- Email format validation
- Age range validation (1-120)
- Real-time error messages
- Error highlighting

### Delete Confirmation

- Modal dialog with user details
- Confirmation required before deletion
- Success/error toast notifications

## 🎯 API Integration

The application uses the [DummyJSON Users API](https://dummyjson.com/docs/users):

- `GET /users?limit=10&skip=0` - Fetch paginated users
- `GET /users/search?q=John` - Search users
- `GET /users/{id}` - Get single user
- `POST /users/add` - Add new user
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Desktop** (1200px+) - Full layout with side-by-side elements
- **Tablet** (768px - 1199px) - Adjusted grid layouts
- **Mobile** (<768px) - Stacked layouts, full-width buttons

## 🌙 Dark Mode

Automatic dark mode support based on system preferences using CSS `prefers-color-scheme` media query.

## 🎨 UI Components

All UI components are custom-built without external libraries:

- **Modal** - Reusable modal with overlay
- **Toast** - Auto-dismissing notifications
- **ConfirmDialog** - Confirmation dialogs
- **UserForm** - Complex form with validation
- **SkeletonLoader** - Loading state placeholders
- **Buttons** - Primary, secondary, and danger variants

## 📂 Project Structure

```
frontend-developer-coding-assignment/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.jsx
│   │   ├── ConfirmDialog.css
│   │   ├── Modal.jsx
│   │   ├── Modal.css
│   │   ├── Toast.jsx
│   │   ├── Toast.css
│   │   ├── UserForm.jsx
│   │   ├── UserForm.css
│   │   ├── SkeletonLoader.jsx
│   │   └── SkeletonLoader.css
│   ├── pages/
│   │   ├── UsersList.jsx
│   │   ├── UsersList.css
│   │   ├── UserDetails.jsx
│   │   └── UserDetails.css
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

## 🔍 Code Quality

- **ES6+ JavaScript** - Modern JavaScript features
- **Component-based architecture** - Reusable components
- **Clean code practices** - Readable and maintainable
- **Proper error handling** - Try-catch blocks and error states
- **Loading states** - Skeleton loaders for better UX
- **Accessibility** - Semantic HTML and ARIA labels

## 🚀 Deployment

### Live Demo
🌐 **[View Live Application](#)** *(Add your deployment link here)*

### Deploy Your Own

#### Option 1: Vercel (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/user-management-dashboard)

1. Click the button above or go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Vercel will auto-detect Vite configuration
4. Click "Deploy"
5. Your app will be live in ~2 minutes!

#### Option 2: Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Click the button above
2. Connect your GitHub repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

#### Option 3: Manual Build
```bash
# Build the project
npm run build

# The dist folder is ready to deploy to any static hosting service
```

**Supported Platforms:**
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Any static hosting service

For detailed deployment instructions, see [SUBMISSION_GUIDE.md](./SUBMISSION_GUIDE.md)

## 📸 Screenshots

### Users List Page - Desktop View
![Users List Desktop](./src/assets/add-user-modal.png)
*Clean card-based layout with user cards displaying key information*

### Users List Page - Mobile Responsive View
![Users List Mobile](./src/assets/users-list-mobile.png)
*Fully responsive design optimized for mobile devices with stacked layout*

### Search Functionality
![Search Feature](./src/assets/search-functionality.png)
*Real-time search across user names and emails with filter options*

### Filter & Sort Options
![Filter and Sort](./src/assets/toast-notification.png)
*Filter by gender and role, sort by name and age*

### User Details Page
![User Details](./src/assets/user-details-modal.png)
*Comprehensive user information displayed in modal view*

### Add User Modal
![Add User Form](./src/assets/users-list-desktop.png)
*Form with comprehensive validation for adding new users*

### Edit User Modal
![Edit User](./src/assets/vite.svg)
*Pre-filled form for editing existing user information*

### Toast Notifications
![Success Toast](./src/assets/toast-notification.png)
*Real-time feedback for user actions with success/error messages*

## 🐛 Known Limitations

- The DummyJSON API is a mock API, so:
  - Added/updated users are not persisted
  - Deleted users return success but data remains
  - This is expected behavior for demonstration purposes

## 🤝 Contributing

This is a coding assignment project. For production use, consider:
- Adding unit tests (Jest, React Testing Library)
- Implementing TypeScript for type safety
- Adding end-to-end tests (Cypress, Playwright)
- Implementing state management (Redux, Zustand)
- Adding authentication and authorization

## 📄 License

This project is created as a coding assignment and is free to use for educational purposes.

## 👨‍💻 Author

Created as part of a Frontend Developer Coding Assignment

---

**Note:** This application uses the DummyJSON API for demonstration purposes. All data operations are simulated and not persisted on the server.
