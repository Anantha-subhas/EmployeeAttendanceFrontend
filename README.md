# Employee Attendance Management System

A modern, responsive React application for managing employee attendance with a beautiful UI built using Tailwind CSS and Framer Motion animations.

## Features

- **🔐 Secure Authentication**: Simple username/password login system
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean, professional interface with smooth animations
- **⏰ Real-time Clock**: Live current time display
- **✅ Check-in/Check-out**: Prevent multiple check-ins and enforce proper workflow
- **📊 Attendance History**: Comprehensive view of all attendance records
- **🔍 Advanced Filtering**: Search, filter, and sort attendance data
- **📈 Statistics Dashboard**: Visual overview of attendance metrics
- **💾 Local Storage**: Data persists between browser sessions
- **📤 Export Functionality**: Download attendance data as CSV

## Demo Credentials

Use these credentials to test the system:

- **Username**: `john.doe`
- **Password**: `password123`

Additional test accounts:
- `jane.smith` / `password123`
- `mike.johnson` / `password123`

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Hooks + Local Storage

## Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Quick Start

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Login.jsx       # Authentication page
│   ├── Dashboard.jsx   # Main dashboard with check-in/out
│   ├── AttendanceHistory.jsx # Attendance records view
│   └── Navbar.jsx      # Navigation component
├── hooks/              # Custom React hooks
│   ├── useAuth.js      # Authentication logic
│   └── useAttendance.js # Attendance data management
├── utils/              # Utility functions
│   └── dateUtils.js    # Date formatting helpers
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## Key Features Explained

### Authentication System
- Simple username/password validation
- Session persistence using Local Storage
- Automatic redirect to login for unauthenticated users

### Attendance Management
- **Check-in**: Records start time and prevents duplicates
- **Check-out**: Calculates total hours worked
- **Validation**: Ensures proper check-in before check-out
- **Status Tracking**: Visual indicators for attendance status

### Data Persistence
- All data stored in browser's Local Storage
- Survives browser refresh and restart
- Separate storage for each user's attendance records

### Responsive Design
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

## Customization

### Adding New Employees
Edit `src/hooks/useAuth.js` and add new entries to the `EMPLOYEES` array:

```javascript
const EMPLOYEES = [
  // ... existing employees
  { 
    id: 4, 
    username: 'new.employee', 
    password: 'password123', 
    name: 'New Employee' 
  }
]
```

### Styling Changes
- Modify `src/index.css` for global styles
- Update `tailwind.config.js` for custom colors and animations
- Component-specific styles are in the respective JSX files

### Adding New Features
- Create new components in `src/components/`
- Add new routes in `src/App.jsx`
- Extend hooks for additional functionality

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- **Lazy Loading**: Components load only when needed
- **Optimized Animations**: Smooth 60fps animations
- **Efficient Re-renders**: Minimal unnecessary component updates
- **Local Storage**: Fast data access without network requests

## Security Considerations

- **Client-side Only**: This is a demo application
- **No Backend**: All data stored locally in the browser
- **Production Use**: Consider implementing proper backend authentication
- **Data Privacy**: Local storage data is accessible to users

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   ```

2. **Dependencies Issues**
   ```bash
   # Clear npm cache and reinstall
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build Errors**
   - Ensure Node.js version is 16+
   - Check for syntax errors in component files
   - Verify all imports are correct

### Performance Issues

- Check browser console for errors
- Ensure animations are running smoothly
- Monitor Local Storage usage

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For questions or issues:
- Check the troubleshooting section
- Review the code comments
- Ensure all dependencies are properly installed

---

**Note**: This is a demonstration application. For production use, implement proper backend services, database storage, and security measures.
