# Task Manager - Full-Stack MERN Application

A modern, responsive task management application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring a Kanban-style board for organizing tasks efficiently.

## 🚀 Features

### Core Functionality
- **Kanban Board**: Three-column layout (To Do, In Progress, Done) for visual task organization
- **Drag & Drop**: Intuitive task movement between columns using react-beautiful-dnd
- **Task Management**: Create, read, update, and delete tasks with full CRUD operations
- **User Authentication**: Secure email/password authentication with JWT tokens
- **Task History**: Complete audit trail of all task changes and status updates

### Task Properties
- **Title & Description**: Rich text input for task details
- **Priority Levels**: Low, Medium, High with color-coded visual indicators
- **Due Dates**: Optional deadline setting with overdue highlighting
- **Status Tracking**: Real-time status updates across the Kanban board
- **Timestamps**: Creation and modification tracking for all tasks

### User Experience
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Updates**: Instant feedback for all user actions
- **Toast Notifications**: User-friendly success/error messages
- **Modal Interfaces**: Clean, focused forms for task creation and editing
- **Visual Feedback**: Hover effects, loading states, and smooth animations

## 🛠️ Tech Stack

### Backend
- **Node.js**: Server runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **JWT**: JSON Web Token authentication
- **bcryptjs**: Password hashing and security
- **Express Validator**: Input validation and sanitization
- **Helmet**: Security middleware
- **Morgan**: HTTP request logging

### Frontend
- **React 18**: Modern React with hooks and context
- **React Router**: Client-side routing and navigation
- **React Beautiful DnD**: Smooth drag and drop functionality
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API communication
- **React Hot Toast**: Elegant toast notifications
- **Lucide React**: Beautiful, customizable icons
- **Date-fns**: Modern date utility library

## 📁 Project Structure

```
task-manager/
├── backend/                 # Node.js + Express server
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Authentication middleware
│   ├── server.js           # Main server file
│   └── package.json        # Backend dependencies
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React context providers
│   │   ├── App.js          # Main app component
│   │   └── index.js        # App entry point
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
└── package.json            # Root package.json with scripts
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Backend
   cd backend
   cp env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas (cloud)
   # Update MONGODB_URI in .env
   ```

5. **Run the application**
   ```bash
   # Development mode (both frontend and backend)
   npm run dev
   
   # Or run separately:
   npm run server    # Backend only (port 5000)
   npm run client    # Frontend only (port 3000)
   ```

### Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
```

## 📱 Usage

### Authentication
1. **Register**: Create a new account with email and password
2. **Login**: Sign in with your credentials
3. **JWT tokens** are automatically managed and stored securely

### Task Management
1. **Create Tasks**: Click "Create New Task" button
2. **Fill Details**: Add title, description, priority, and due date
3. **Drag & Drop**: Move tasks between columns to update status
4. **Edit Tasks**: Click on any task to view/edit details
5. **View History**: Check the complete audit trail of task changes

### Kanban Board
- **To Do**: New tasks and pending items
- **In Progress**: Currently active tasks
- **Done**: Completed tasks

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Change task status
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/:id/history` - Get task history

## 🎨 Customization

### Styling
- **Tailwind CSS**: Easy to customize colors, spacing, and components
- **Component Classes**: Reusable CSS classes in `src/index.css`
- **Responsive Design**: Mobile-first approach with breakpoint utilities

### Adding Features
- **New Task Fields**: Extend the Task model and forms
- **Additional Columns**: Modify the columns array in Dashboard.js
- **Custom Validations**: Add validation rules in backend routes

## 🚀 Deployment

### Backend Deployment
1. **Environment Variables**: Set production values
2. **Database**: Use MongoDB Atlas or production MongoDB
3. **Process Manager**: Use PM2 or similar for Node.js apps
4. **Reverse Proxy**: Nginx or Apache for production

### Frontend Deployment
1. **Build**: `npm run build`
2. **Static Hosting**: Deploy to Netlify, Vercel, or AWS S3
3. **Environment**: Update API endpoints for production

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for password security
- **Input Validation**: Express-validator for data sanitization
- **Helmet**: Security headers and middleware
- **CORS**: Cross-origin resource sharing configuration

## 📊 Performance

- **React 18**: Latest React features and optimizations
- **Efficient Re-renders**: Optimized component updates
- **Lazy Loading**: Component-based code splitting ready
- **MongoDB Indexing**: Optimized database queries
- **Caching**: Ready for Redis integration

## 🧪 Testing

The application is structured for easy testing:
- **Component Testing**: React Testing Library ready
- **API Testing**: RESTful endpoints for integration testing
- **Database Testing**: MongoDB connection testing utilities

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch
3. **Commit** your changes
4. **Push** to the branch
5. **Open** a Pull Request

## 📝 Future Improvements

### Short Term (1-2 months)
- **Task Categories/Tags**: Organize tasks by project or type
- **File Attachments**: Upload and manage task-related files
- **Task Comments**: Collaborative discussion on tasks
- **Email Notifications**: Due date reminders and updates
- **Search & Filter**: Advanced task discovery

### Medium Term (3-6 months)
- **Team Collaboration**: Multi-user task sharing
- **Time Tracking**: Log time spent on tasks
- **Reporting**: Analytics and progress insights
- **Mobile App**: React Native or PWA
- **API Rate Limiting**: Enhanced security and performance

### Long Term (6+ months)
- **Real-time Updates**: WebSocket integration
- **Advanced Permissions**: Role-based access control
- **Integration APIs**: Connect with external tools
- **Offline Support**: Service worker implementation
- **Multi-language**: Internationalization support

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
```bash
# Check if MongoDB is running
mongod --version
# Start MongoDB service
sudo systemctl start mongod
```

**Port Already in Use**
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

**Node Modules Issues**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Frontend Build Errors**
```bash
# Clear React build cache
rm -rf frontend/build
npm run build
```

## 📞 Support

- **Issues**: Create GitHub issues for bugs or feature requests
- **Documentation**: Check this README and code comments
- **Community**: Join our development discussions

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Happy Task Managing! 🎯**

Built with ❤️ using the MERN stack 