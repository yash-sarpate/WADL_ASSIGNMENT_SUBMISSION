# 📱 Angular Authentication App - Distribution Guide

## ⚡ Quick Start (Choose Your Method)

### **Method 1: Fastest - One Command (macOS/Linux)**
```bash
cd auth-app && npm install && npm start
```

### **Method 2: Fastest - One Command (Windows)**
```cmd
cd auth-app && npm install && npm start
```

### **Method 3: Automated Setup (macOS/Linux)**
```bash
cd auth-app
chmod +x setup.sh
./setup.sh
```

### **Method 4: Automated Setup (Windows)**
- Double-click `setup.bat` in the auth-app folder
- Or open Command Prompt and run:
```cmd
cd auth-app
setup.bat
```

---

## 📋 Before You Start

✅ Have **Node.js v18+** installed ([Download](https://nodejs.org/))  
✅ Have **npm v9+** installed (comes with Node.js)

Check your versions:
```bash
node -v
npm -v
```

If Node is not installed or is outdated, download the LTS version from https://nodejs.org/

---

## 🎯 What You'll Get

A fully functional Angular authentication system with:
- ✅ User registration form
- ✅ User login with validation
- ✅ Protected profile page
- ✅ Route guards
- ✅ Session management with localStorage
- ✅ Responsive design

---

## 🧪 Test the App

Once the dev server starts at `http://localhost:4200`:

1. **Register** a new account
   - Username: `john_doe`
   - Email: `john@example.com`
   - Password: `password123`

2. **Login** with those credentials
   - You'll be automatically routed to Profile

3. **Profile** page shows your info
   - Click Logout to end session
   - Try accessing Profile without logging in → redirected to Login

---

## 📁 Project Files Included

```
auth-app/
├── src/                    # Source code
│   ├── app/
│   │   ├── components/     # Login, Register, Profile
│   │   ├── guards/         # AuthGuard (route protection)
│   │   ├── services/       # AuthService (logic & data)
│   │   ├── models/         # User interface
│   │   └── app.module.ts   # Main module
│   └── index.html
├── package.json            # Dependencies
├── angular.json            # Angular config
├── tsconfig.json           # TypeScript config
├── setup.sh                # Linux/macOS auto-setup
├── setup.bat               # Windows auto-setup
├── SETUP.md                # Detailed setup guide
└── README.md               # Project docs
```

---

## 🔧 Manual Setup (Step-by-Step)

If you prefer manual setup:

```bash
# 1. Navigate to project folder
cd auth-app

# 2. Install dependencies
npm install

# 3. Start dev server
npm start
```

The app opens at `http://localhost:4200`.

---

## 🛠️ Available Commands

```bash
npm start       # Start dev server (http://localhost:4200)
npm run build   # Build for production (creates dist/ folder)
npm test        # Run unit tests
```

---

## ⚙️ Configuration

### Change Port (if 4200 is taken)
Edit `package.json`:
```json
"start": "ng serve --port 3000 --open"
```

### Disable Auto-Open Browser
Edit `package.json`:
```json
"start": "ng serve --port 4200"
```

---

## ❌ Troubleshooting

### **Issue: Port 4200 already in use**
```bash
# macOS/Linux: Find process using port 4200
lsof -i :4200

# Windows: Find process using port 4200
netstat -ano | findstr :4200

# Use a different port
npm start -- --port 3000
```

### **Issue: Node version too old**
```bash
node -v  # Check version

# If below v18, install nvm and update:
nvm install 18
nvm use 18
npm install
npm start
```

### **Issue: npm install fails**
```bash
# Clear npm cache
npm cache clean --force

# Remove old node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### **Issue: Permission denied on setup.sh (macOS/Linux)**
```bash
chmod +x setup.sh
./setup.sh
```

---

## 📚 Project Architecture

### Components
- **LoginComponent** – Email/password form with validation
- **RegisterComponent** – New user signup form
- **ProfileComponent** – Displays logged-in user info (protected)

### Services
- **AuthService** – Handles login/register logic, manages user state in localStorage

### Guards
- **AuthGuard** – Protects /profile route, redirects to /login if not authenticated

### Models
- **User** – Interface defining user data structure

---

## 🔐 Important Security Notes

⚠️ **This is a demo/learning app.** For production:

1. **Never store plaintext passwords** – Use bcrypt or similar on backend
2. **Don't use localStorage for sensitive data** – Use httpOnly cookies
3. **Implement a real backend** – Use Node.js/Express, Django, etc.
4. **Use HTTPS** – Always in production
5. **Add email verification** – Confirm user email before account creation
6. **Implement JWT or sessions** – For secure token management

---

## 💡 Next Steps

### Learn Angular
- [Official Docs](https://angular.io/)
- [Angular Tutorial](https://angular.io/tutorial)
- [Angular Style Guide](https://angular.io/guide/styleguide)

### Extend This App
- Add HTTP client to connect to a backend
- Implement password reset functionality
- Add user profile editing
- Create admin dashboard
- Add role-based access control (RBAC)

### Deploy
- [Deploy to Netlify](https://docs.netlify.com/frameworks/angular/)
- [Deploy to Vercel](https://vercel.com/guides/deploying-angular-with-vercel)
- [Deploy to Firebase](https://firebase.google.com/docs/hosting)
- [Deploy to AWS](https://aws.amazon.com/blogs/mobile/deploying-angular-applications-with-aws/)

---

## 📞 Support

If you run into issues:

1. Check Node version: `node -v` (should be v18+)
2. Check npm version: `npm -v` (should be v9+)
3. Clear cache: `npm cache clean --force`
4. Delete node_modules: `rm -rf node_modules`
5. Reinstall: `npm install`
6. Restart dev server: `npm start`

---

## 📄 License

This project is open source and available for educational purposes.

---

**Ready to get started? Run one of the commands above!** 🚀

Questions or feedback? Check the Angular docs or community forums.

Happy coding! 💻✨
