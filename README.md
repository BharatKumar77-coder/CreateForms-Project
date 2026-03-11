# CreateForms

A full-stack MERN application for creating, customizing, and managing dynamic no-code forms.

---

## Features

**Admin – Form Builder**
- Visual no-code form builder with live preview
- Supported field types: Text, Textarea, Number, Email, Dropdown, Checkbox, Radio, Date
- Customizable styling — background colour, primary colour, fonts, border radius, label colour
- Reorder, duplicate, and delete fields

**Admin – Form Management**
- Dashboard to view, search, edit, duplicate, and delete forms
- One-click shareable public link for each form

**Public – Form Submission**
- Clean, responsive form renderer accessible via shareable URL
- Client-side required-field validation
- Success confirmation screen

**Admin – Responses**
- Data table with all submissions per form
- Search/filter across response data
- CSV download for offline analysis

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite 7, Tailwind CSS 4 |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose 9 |
| Icons | React Icons (Heroicons) |

---

## Project Structure

```
CreateForms/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Navbar, FormCard, FieldEditor, StylePanel, FormPreview, DynamicField
│   │   ├── pages/          # DashboardPage, FormBuilderPage, PublicFormPage, ResponsesPage
│   │   ├── services/       # Axios API service layer
│   │   └── App.jsx         # React Router setup
│   └── vite.config.js      # Vite config with Tailwind + API proxy
│
└── server/                 # Express backend
    ├── models/             # Form & Response Mongoose schemas
    ├── routes/             # formRoutes & responseRoutes
    ├── server.js           # Entry point
    └── .env                # Environment variables
```

---

## Getting Started

### Prerequisites

- **Node.js** v18+
- **MongoDB** running locally (or a remote URI)

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd CreateForms

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Configuration

Edit `server/.env` if your MongoDB URI differs from the default:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/createforms
```

### Running

```bash
# Terminal 1 – Start the backend
cd server
npm start

# Terminal 2 – Start the frontend
cd client
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api

---

## API Endpoints

### Forms

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/forms` | List all forms |
| `GET` | `/api/forms/:id` | Get a single form |
| `POST` | `/api/forms` | Create a new form |
| `PUT` | `/api/forms/:id` | Update a form |
| `DELETE` | `/api/forms/:id` | Delete a form |
| `POST` | `/api/forms/:id/duplicate` | Duplicate a form |

### Responses

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/responses/:formId` | Submit a response |
| `GET` | `/api/responses/:formId` | List responses for a form |
| `GET` | `/api/responses/:formId/download` | Download responses as CSV |

---


