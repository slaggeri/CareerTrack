# CareerTrack – MERN Job Application Tracker

CareerTrack is a full-stack job application tracker built with MongoDB, Express.js, React.js and Node.js. It helps job seekers organize opportunities, monitor application stages, record interview dates and keep follow-up notes in one place.

> Assessment project for the Frigga Cloud Software Developer Intern practical challenge.

## Features

- Dashboard summary: total applications, active applications, interviews and offers.
- Create, view, update and delete job application records (CRUD).
- Search by company, role or location; filter by application status.
- Track company, role, location, job type, status, applied date, interview date, job URL and notes.
- Server-side validation through Mongoose schema constraints and clear API errors.
- Responsive React interface with loading, empty, success and error states.
- Express security middleware: Helmet, CORS allow-list and API rate limiting.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, JavaScript, CSS, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Quality | Node test runner, manual API test checklist |

## Architecture

```text
careertrack-mern/
├── client/                    # React + Vite frontend
│   └── src/
│       ├── components/         # Reusable form components
│       ├── services/api.js     # Centralized HTTP client
│       ├── App.jsx             # Dashboard and workflows
│       └── styles.css
├── server/                    # Express REST API
│   ├── src/
│   │   ├── config/db.js        # MongoDB connection
│   │   ├── controllers/        # Request/business logic
│   │   ├── middleware/         # Error handling
│   │   ├── models/             # Mongoose schemas
│   │   ├── routes/             # API routes
│   │   ├── app.js              # Express configuration
│   │   └── server.js           # Startup and DB connection
│   └── tests/
└── docs/                       # Assessment and testing notes
```

Request flow: React UI → `client/src/services/api.js` → Express route → controller → Mongoose model → MongoDB. The API returns JSON with a `success` flag and a `data` or `message` field.

## Prerequisites

- Node.js 20 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Git

## Installation and run

1. Clone the repository and enter the folder:

   ```bash
   git clone https://github.com/YOUR_USERNAME/careertrack-mern.git
   cd careertrack-mern
   ```

2. Configure the backend:

   ```bash
   cd server
   npm install
   cp .env.example .env
   ```

   On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed. Edit `.env` and set `MONGODB_URI`. For a local database the example URI is `mongodb://127.0.0.1:27017/careertrack`.

3. Start MongoDB, then start the backend in the `server` terminal:

   ```bash
   npm run dev
   ```

   API base URL: `http://localhost:5000/api`. Health check: `http://localhost:5000/api/health`.

4. Open a second terminal and configure/start the frontend:

   ```bash
   cd client
   npm install
   cp .env.example .env
   npm run dev
   ```

   Open `http://localhost:5173`.

Optional: populate the database with example records from another backend terminal using `cd server && npm run seed`. Run this only once on an empty/demo database; it inserts sample records and does not clear existing data.

The client `.env` variable `VITE_API_URL` defaults to `http://localhost:5000/api`. Set `CLIENT_URL` in the server `.env` to the exact frontend origin if it changes.

## API reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/applications` | List applications |
| GET | `/api/applications?search=google&status=Interview` | Search/filter |
| GET | `/api/applications/stats` | Status summary |
| POST | `/api/applications` | Create application |
| PATCH | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |

Example POST body:

```json
{
  "company": "Frigga Cloud",
  "role": "Software Developer Intern",
  "location": "Remote",
  "jobType": "Internship",
  "status": "Applied",
  "appliedDate": "2026-12-20",
  "interviewDate": null,
  "jobUrl": "https://example.com/jobs/123",
  "notes": "Completed the practical assessment."
}
```

Required fields: `company` and `role`. Status values: `Applied`, `Shortlisted`, `Interview`, `Offered`, `Rejected`. Job type values: `Full-time`, `Internship`, `Contract`, `Part-time`.

## Testing and debugging

Run the backend's automated checks:

```bash
cd server
npm test
```

Build-check the frontend:

```bash
cd client
npm run build
```

Manual end-to-end checklist (perform with MongoDB and both servers running):

- [ ] Health endpoint returns HTTP 200.
- [ ] Add an application with company and role; confirm it appears in the table and MongoDB.
- [ ] Try submitting without company or role; confirm the form blocks it.
- [ ] Edit status to Interview and add an interview date; confirm changes persist after refresh.
- [ ] Search by company and filter by status; confirm the results match.
- [ ] Delete a record; confirm it disappears and dashboard totals update.
- [ ] Stop MongoDB/API temporarily; confirm the frontend shows a useful error and Retry works after restart.
- [ ] Test at desktop and mobile widths.

You can also exercise the API with Postman or curl. Example:

```bash
curl http://localhost:5000/api/health
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"company":"Frigga Cloud","role":"Software Developer Intern","jobType":"Internship"}'
```

## Screenshots / demonstration

Run the application and capture:

1. Dashboard with summary cards and a few sample applications.
2. Add/Edit Application modal.
3. Search and status filter in action.

Add images to `docs/screenshots/` and embed them here, for example:

```md
![CareerTrack dashboard](docs/screenshots/dashboard.png)
```

A short screen recording can be uploaded as a GitHub release asset or an unlisted video; add its link here after creating it.

## AI development experience – Code0

The assessment specifically requires Code0 usage. Install the [Code0 VS Code extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0), use it during your own development session, and complete `docs/CODE0_ACTIVITY_LOG.md` with the real prompts, suggestions, checks and outcomes from your session. Do not claim activities you did not perform. You should independently inspect and test every suggested change and be ready to explain it.

## Known limitations / future improvements

- This assessment version is a single-workspace prototype; authentication, user accounts and per-user data isolation are not implemented.
- No pagination yet; the list endpoint currently returns all matching records.
- No automated browser/UI test suite or hosted deployment is included.
- The dashboard interview count is based on the current filtered result set; status summary cards are based on all records.
- Production deployment should use HTTPS, managed secrets, stricter CORS configuration, database backups, request validation/rate limits tuned to traffic, and authentication/authorization.

## Submission checklist

- [ ] Run automated tests and frontend production build successfully.
- [ ] Complete the manual workflow checklist.
- [ ] Capture real screenshots or demo recording.
- [ ] Complete the Code0 activity log from actual extension use.
- [ ] Push the project to a **public** GitHub repository and replace placeholder links.
- [ ] Confirm a fresh clone can be installed and run using only this README.
