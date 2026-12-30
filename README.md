# Employee Directory

This is a simple Employee Directory web app built with ReactJS and Vite.
It was made based on the given interview test document (**PID: FRONTEND-EMP-001** - Employee Management System, Employee Directory module).

The goal is to keep the code clean, simple, and easy to understand without over-engineering.

---

## Prerequisites

Make sure you have these installed on your machine:

- Node.js (v18 or above)
- npm (comes with Node.js)

---

## Installation

1. Open the project folder in your terminal.
2. Install the required packages:

```bash
npm install
```

---

## How to Run

### Option 1: Run frontend and mock API together

```bash
npm run dev:all
```

- Frontend runs at: `http://localhost:5173`
- Mock API runs at: `http://localhost:3001/employees`

### Option 2: Run them separately

Open two terminals in the project folder.

In terminal 1, start the mock API server:

```bash
npm run server
```

In terminal 2, start the React app:

```bash
npm run dev
```

### Other Useful Commands

- Build for production: `npm run build`
- Preview production build: `npm run preview`
- Run lint check: `npm run lint`

---

## API and Mock Server Setup

This project uses **JSON Server** to simulate a REST API.
All sample employee records are stored in `db.json`.

Vite proxies requests starting with `/api` to `http://localhost:3001`, so there are no CORS issues during local development.
If you want to use a different API URL, create a `.env` file based on `.env.example` and set `VITE_API_BASE_URL`.

Endpoints used:

- `GET /api/employees` - Load all employees
- `POST /api/employees` - Add a new employee
- `PUT /api/employees/:id` - Update an existing employee

---

## Features Added

As asked in the given document, these features are included:

- **Employee list:** Shows Employee ID, Name, Email, Department, Designation, and Status.
- **Responsive layout:** Uses a table on desktop and cards on tablet and mobile screens.
- **Summary counts:** Shows total, active, on leave, and inactive employees at the top.
- **Add employee:** Opens a form modal to add a new employee and saves it to `db.json` through the API.
- **Edit employee:** Clicking Edit opens the same form prefilled with the selected employee's details.
- **Auto refresh:** After adding or updating a record, the list refreshes from the API.
- **Search and filter:** Search by name or email, filter by department and status, and clear everything in one click.
- **Form validation:** Checks required fields, email format, Employee ID format, and duplicate ID or email before saving.
- **UI states:** Handles loading skeleton, empty list, no search results, API error with a Retry button, and success message banners.

---

## Project Structure and API Integration

- `src/api/employeeApi.js` - API calls (`GET`, `POST`, `PUT`)
- `src/constants/employeeConstants.js` - Departments, statuses, and default form values
- `src/utils/validation.js` - Form validation and input cleanup
- `src/components/` - Reusable UI pieces (Header, StatsBar, SearchFilterBar, EmployeeTable, EmployeeFormModal, StatusBadge, FeedbackBanner, StateFeedback)
- `src/App.jsx` - Main state, filtering, and API flow
- `db.json` - Sample employee data for JSON Server

Employee records are not hardcoded inside the UI components.
When the app opens, `App.jsx` calls `fetchEmployees()` from `src/api/employeeApi.js` to load data from JSON Server.
When you add or edit an employee, the modal sends a `POST` or `PUT` request and refreshes the list from the API.
Search and filters work on top of that loaded data using `useMemo`.

---

## Screenshots

Add screenshots of the listing screen and the add/edit form screens here (for example inside a `screenshots/` folder):

- Employee Listing (desktop and mobile)
- Add Employee modal
- Edit Employee modal

---

## Notes

- All names and code follow a simple, consistent style with no lint warnings or console errors.
- Features like login, roles, payroll, leave, file uploads, and deployment are kept out of scope as mentioned in the document.
