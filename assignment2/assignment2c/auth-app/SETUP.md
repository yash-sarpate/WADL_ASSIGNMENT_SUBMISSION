# Angular Authentication App - Quick Setup Guide

## 📋 Prerequisites
- **Node.js** v18 LTS or higher ([download](https://nodejs.org/))
- **npm** v9 or higher (comes with Node.js)

Verify installation:
```bash
node -v
npm -v
```

---

## 🚀 One-Command Setup & Run

Copy and paste this single command into your terminal to clone, install, and start the app:

```bash
git clone https://github.com/YOUR_REPO/auth-app.git && cd auth-app && npm install && npm start
```

**Or if you don't have git**, download the project files and run:
```bash
cd path/to/auth-app && npm install && npm start
```

The dev server will start at `http://localhost:4200` and open automatically in your browser.

---

## 📁 Project Structure

```
auth-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/          # Login form component
│   │   │   ├── register/       # Register form component
│   │   │   └── profile/        # Protected profile component
│   │   ├── guards/
│   │   │   └── auth.guard.ts   # Route guard (protects /profile)
│   │   ├── models/
│   │   │   └── user.model.ts   # User interface
│   │   ├── services/
│   │   │   └── auth.service.ts # Authentication logic & localStorage
│   │   ├── app.component.*     # Root component & navigation
│   │   ├── app.module.ts       # App module (declarations & imports)
│   │   └── app.routes.ts       # Route configuration
│   ├── index.html              # HTML entry point
│   ├── main.ts                 # Bootstrap
│   ├── polyfills.ts            # Angular polyfills
│   └── styles.css              # Global styles
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── angular.json                # Angular CLI config
└── README.md                   # Project docs
```

---

## 🧪 Testing the App

### 1. Register a New User
- Navigate to **Register** tab
- Fill in: Username, Email, Password
- Click **Register**
- You'll be redirected to Login

### 2. Login
- Navigate to **Login** tab
- Enter the email & password you registered
- Click **Login**
- You'll be routed to **Profile** page

### 3. View Profile
- **Profile** page shows your username and email
- Click **Logout** to end the session
- Try accessing Profile again → you'll be redirected to Login (guard protection works!)

---

## 💾 Data Persistence

User accounts are stored in browser `localStorage` (demo only). 
- Data persists across page reloads
- Data is cleared when you clear browser cache
- ⚠️ **Never store plaintext passwords in production** — use a backend with hashed passwords + JWT/session tokens

---

## 📝 Available Scripts

```bash
# Start dev server (watches for file changes)
npm start

# Build for production
npm run build

# Run unit tests (if configured)
npm test
```

---

## 🔧 Customization

### Change Port
Edit `package.json` script:
```json
"start": "ng serve --port 3000 --open"
```

### Add Features
- **Reactive Forms** (better validation)
- **HTTP Client** (connect to backend API)
- **Material Design** (professional UI)
- **Email validation**
- **Password strength indicator**

---

## ❌ Troubleshooting

### Port 4200 Already in Use
```bash
ng serve --port 4300
```

### Node Version Issues
Ensure you have Node 18+:
```bash
node -v  # Should be v18.x.x or higher
```

If not, install nvm and switch:
```bash
nvm install 18
nvm use 18
```

### Clear npm Cache
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Key Features

✅ User registration with form validation  
✅ Secure login with email/password matching  
✅ Protected routes using AuthGuard  
✅ Session persistence with localStorage  
✅ Clean component-based architecture  
✅ TypeScript for type safety  
✅ Responsive design  

---

## 🔐 Security Notes (For Production)

- **Don't store plaintext passwords** – use bcrypt/hashing on backend
- **Don't use localStorage for sensitive tokens** – use httpOnly cookies
- **Implement JWT or session-based auth** on a backend server
- **Use HTTPS** in production
- **Validate inputs** on both client and server

---

## 📖 Learn More

- [Angular Documentation](https://angular.io/docs)
- [Angular Authentication Guide](https://angular.io/guide/security)
- [Route Guards](https://angular.io/guide/router#preventing-unauthorized-access)

---

## 💡 Support

If you encounter issues:
1. Check Node version: `node -v`
2. Clear cache: `npm cache clean --force`
3. Reinstall: `rm -rf node_modules && npm install`
4. Check for port conflicts: `lsof -i :4200` (macOS/Linux) or `netstat -ano | findstr :4200` (Windows)

---

**Happy coding!** 🎉
