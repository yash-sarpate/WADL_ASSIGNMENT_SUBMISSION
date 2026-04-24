# Auth App (Angular) - minimal auth skeleton

This is a minimal Angular application that demonstrates a simple client-side authentication flow (register, login, profile) using an in-memory + localStorage backing AuthService.

Files created:
- src/app/models/user.model.ts - User interface
- src/app/services/auth.service.ts - register/login/logout + localStorage persistence
- src/app/guards/auth.guard.ts - protects the /profile route
- src/app/components/{register,login,profile} - the three components
- src/app/app.routes.ts - routing configuration
- src/app/app.module.ts - module wiring

Quick start
1. From the project root (this folder), install dependencies:

```bash
cd /home/pict/Downloads/Angular/auth-app
npm install
```

2. Serve the app (requires Angular CLI either globally or via npx):

```bash
npx ng serve --open
```

If you have @angular/cli installed globally you can run `npm start`.

Notes and next steps
- This sample stores users and the current user in localStorage. It's only suitable for demos. In production, replace AuthService with HTTP calls to a backend and never store plaintext passwords.
- Add form validation, stronger UX, and unit tests as needed.
