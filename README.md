# 📅 Angular Interactive Calendar with Events

## 🛠️ Install Packages

```bash
# Step 1: Install Angular CLI
npm install -g @angular/cli

# Step 2: Install project dependencies
cd angular-calendar
npm install
```

## 🚀 Run the Project

Terminal 1 (Backend):
```bash
npm run backend
# Starts JSON Server at http://localhost:3000/events
```

Terminal 2 (Frontend):
```bash
npm start
# Opens Angular app at http://localhost:4200
```

## 📦 All Packages Used
- @angular/core, @angular/material, @angular/cdk - UI Framework
- @ngrx/store, @ngrx/effects, @ngrx/entity - State Management
- json-server - Mock REST API Backend
- rxjs - Reactive programming
- jasmine, karma - Unit testing
- concurrently - Run both servers together

## 🔌 Backend API Endpoints
- GET    /events       → All events
- POST   /events       → Create event
- PUT    /events/:id   → Update event
- DELETE /events/:id   → Delete event

## 🧪 Run Tests
```bash
npm test
```

## 📁 Project Structure
```
src/app/
  models/         → CalendarEvent interface
  services/       → EventService (HTTP CRUD)
  store/          → NgRx actions/reducer/effects/selectors
  components/
    calendar/     → Month/Week/Day views
    event-dialog/ → Add/Edit/Delete form
backend/
  db.json         → Mock database
```
