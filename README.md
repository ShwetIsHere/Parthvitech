# Employee Directory (PID: FRONTEND-EMP-001)

A clean, responsive **Employee Management System – Employee Directory** module built with **ReactJS (Vite)** and a **JSON Server** mock REST API.

Users can view employee records in a structured desktop table or responsive mobile card layout, add new employees, edit existing records with prefilled forms, and quickly search or filter by department and employment status.

---

## Features Implemented

- **Employee Listing**
  - Structured table layout on desktop (`>= 768px`) and responsive card layout on mobile (`< 768px`).
  - Displays **Employee ID, Name, Email, Department, Designation, and Status**.
  - Summary metrics bar showing Total, Active, On Leave, and Inactive counts.
  - Handles **loading** (skeleton rows), **empty** (no records / no matching results), and **error** (with Retry button) states.
- **Add & Edit Employee**
  - Reusable modal form for both creating and editing employee records.
  - Clicking **Edit** prefills the form with the selected employee's details.
  - Client-side validation for required fields, valid email format, valid Employee ID format, and duplicate Employee ID / email checks.
  - Inline field-level error messages and API submission error feedback.
  - Refreshes the directory from the API after every successful add or update, with a dismissible success banner.
- **Search & Filter**
  - Live search by **name** or **email**.
  - Filter by **department** and **employment status**.
  - One-click **Clear** action to reset search and filters.
- **REST API Integration**
  - Uses **JSON Server** (`db.json`) so employee data is genuinely fetched, created, and updated via HTTP requests rather than hardcoded.

---

## Prerequisites

- **Node.js** `v18+` (tested with `v24.18.1`)
- **npm** `v9+`

---

## Installation

```bash
npm install
```

---

## Running the Application

### Option 1: Run API + Frontend together (recommended)

```bash
npm run dev:all
```

This starts both:
- **Mock REST API (JSON Server):** `http://localhost:3001/employees`
- **React Frontend (Vite):** `http://localhost:5173`

### Option 2: Run in two separate terminals

Terminal 1 (Mock API server):
```bash
npm run server
```

Terminal 2 (React dev server):
```bash
npm run dev
```

### Other Commands

| Command | Description |
| --- | --- |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` static checks |

---

## Mock API Configuration & Endpoints

The mock database lives in `db.json` with 10 sample employees containing only the required fields:

```json
{
  "id": 1,
  "employeeId": "EMP-1001",
  "name": "Aarav Sharma",
  "email": "aarav.sharma@parthvitech.com",
  "department": "Engineering",
  "designation": "Senior Frontend Engineer",
  "status": "Active"
}
```

Vite proxies `/api/*` requests to `http://localhost:3001/*` during local development (`vite.config.js`), avoiding CORS issues. You can override the API base URL by setting `VITE_API_BASE_URL` (see `.env.example`).

| Operation | Method | Endpoint (via Vite proxy) | Direct JSON Server URL |
| --- | --- | --- | --- |
| List employees | `GET` | `/api/employees` | `http://localhost:3001/employees` |
| Add employee | `POST` | `/api/employees` | `http://localhost:3001/employees` |
| Update employee | `PUT` | `/api/employees/:id` | `http://localhost:3001/employees/:id` |

---

## Component Structure & API Integration Notes

```text
src/
├── api/
│   └── employeeApi.js         # Fetch helpers (fetchEmployees, createEmployee, updateEmployee)
├── constants/
│   └── employeeConstants.js   # Shared departments, statuses, and default form values
├── utils/
│   └── validation.js          # Form validation and payload sanitization
├── components/
│   ├── Header.jsx             # Page title and primary "Add Employee" action
│   ├── StatsBar.jsx           # Summary counts derived from loaded employee data
│   ├── SearchFilterBar.jsx    # Name/email search, department & status dropdowns, clear action
│   ├── EmployeeTable.jsx      # Desktop table and mobile card representations
│   ├── EmployeeFormModal.jsx  # Shared Add / Edit modal form with validation & loading state
│   ├── StatusBadge.jsx        # Accessible pill indicator for Active / On Leave / Inactive
│   ├── FeedbackBanner.jsx     # Dismissible success / error notification banner
│   └── StateFeedback.jsx      # Loading skeleton, empty state, and error state with retry
├── App.jsx                    # Top-level state management, API orchestration, memoized filtering
├── index.css                  # Design tokens, layout, components, and responsive breakpoints
└── main.jsx                   # React root entry point
```

**Design & State Flow:**
- `App.jsx` is the single source of truth for employee records, loading/error states, active filters, modal state, and feedback notifications.
- `employeeApi.js` isolates all HTTP logic and normalizes error handling so components stay focused on UI and state.
- Filtered employee results are computed with `useMemo` from the fetched list and current search/filter criteria.
- `EmployeeFormModal.jsx` is reused for both **Add** and **Edit** flows; it resets or prefills its local state when opened and validates fields before calling the API.
- After a successful `POST` or `PUT`, `App.jsx` closes the modal, displays a confirmation banner, and calls `loadEmployees({ silent: true })` to refresh the table directly from the server.

---

## Out of Scope

Per the assignment brief, authentication, role management, payroll/attendance/leave, file uploads, bulk imports/exports, and production deployment are intentionally excluded.
