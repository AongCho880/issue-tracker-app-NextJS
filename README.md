# 🐞 Issue Tracker

A full-stack issue tracking app built with **Next.js 14 (App Router)**, **Prisma**, and **MySQL**. Teams can log bugs and feature requests with Markdown descriptions, track their status, assign them to teammates, and follow progress on a dashboard with live counts and a chart.

![Dashboard](docs/screenshots/dashboard.png)

---

## ✨ Features

- **Dashboard**: counts of open, in-progress and closed issues, a bar chart of the breakdown, and the five most recent issues with their assignee's avatar.
- **Issue list**: filter by status, sort by any column (ascending or descending), and paginate (8 per page). All of it is driven by URL query parameters, so every view can be bookmarked or shared.
- **Markdown issues**: write descriptions in a rich Markdown editor (EasyMDE). They are rendered with `react-markdown` and Tailwind Typography.
- **Update status** (Open, In Progress, Closed) from the issue page. The badge and dashboard refresh right away.
- **Assign issues** to any registered user from a dropdown. A toast appears if the change fails.
- **Create, edit and delete** issues. Deleting asks for confirmation first.
- **Google sign-in** with NextAuth. Write routes are protected both in middleware (pages) and on the server (API).
- **Validation on both sides**: the same Zod schemas validate forms in the browser and request bodies in the API.
- **Loading skeletons** on every page, plus a responsive layout for mobile.

## 📸 Screenshots

| Issue list | Filtered and sorted |
|---|---|
| ![Issue list](docs/screenshots/issue-list.png) | ![Filtered list](docs/screenshots/issue-list-filtered.png) |

| Issue details (Markdown, status and assignee) | Changing an issue's status |
|---|---|
| ![Issue details](docs/screenshots/issue-details.png) | ![Status change](docs/screenshots/status-change.png) |

| New issue (Markdown editor) | Delete confirmation |
|---|---|
| ![New issue](docs/screenshots/new-issue.png) | ![Delete confirmation](docs/screenshots/delete-confirmation.png) |

<p align="center"><img src="docs/screenshots/mobile-dashboard.png" width="260" alt="Mobile dashboard"><br><em>Mobile layout</em></p>

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Framework | Next.js 14 (App Router, Server Components, Route Handlers), React 18, TypeScript |
| UI | Radix UI Themes, Tailwind CSS, React Icons, Recharts, react-loading-skeleton |
| Forms and validation | React Hook Form, Zod, EasyMDE (`react-simplemde-editor`) |
| Data fetching | TanStack React Query, Axios |
| Database | MySQL with the Prisma ORM |
| Auth | NextAuth.js v4 (Google provider, Prisma adapter, JWT sessions) |

## 🏗️ Architecture

```mermaid
flowchart LR
    U[Browser] -->|pages| RSC[Server Components<br/>dashboard · list · details]
    U -->|"axios / React Query"| API[Route Handlers<br/>/api/issues · /api/users]
    U -->|sign in| NA[NextAuth<br/>/api/auth/*]
    MW[middleware.ts<br/>protects /issues/new, /issues/edit/*] -.-> RSC
    RSC --> P[(Prisma Client)]
    API --> P
    NA --> P
    NA <-->|OAuth| G[Google]
    P --> DB[(MySQL)]
```

- **Reads** (dashboard, list, details) run in **Server Components** that query Prisma directly, so the client doesn't need an extra API round-trip.
- **Writes** (create, edit, assign, delete) go through **Route Handlers**. Each one checks the session with `getServerSession` and validates the body with Zod.
- **Data model:** `Issue` (title, Markdown description, status `OPEN | IN_PROGRESS | CLOSED`, optional assignee) belongs to a `User`. `Account`, `Session` and `VerificationToken` are the standard NextAuth tables.

### API

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/issues` | ✅ | Create an issue `{ title, description }` |
| `PATCH` | `/api/issues/:id` | ✅ | Update any of `title`, `description`, `status`, `assignedToUserId` |
| `DELETE` | `/api/issues/:id` | ✅ | Delete an issue |
| `GET` | `/api/users` | ✅ | List users' `id`, `name` and `image` for the assignee dropdown (emails are never exposed) |

## 📁 Project Structure

```
app/
├── page.tsx                 # Dashboard (summary, chart, latest issues)
├── issues/
│   ├── list/                # Issue table, status filter, sorting, pagination
│   ├── [id]/                # Issue details, assignee select, edit/delete
│   ├── new/  edit/[id]/     # Create & edit pages (protected)
│   └── _components/         # Shared IssueForm (React Hook Form + Zod + EasyMDE)
├── api/
│   ├── issues/              # POST, PATCH, DELETE route handlers
│   ├── users/               # GET users
│   └── auth/[...nextauth]/  # NextAuth handler
├── auth/                    # authOptions + SessionProvider
├── components/              # Badge, Pagination, Skeleton, Spinner, ErrorMessage…
└── validationSchemas.ts     # Zod schemas shared by client & server
prisma/
├── schema.prisma            # Data model
└── migrations/              # SQL migrations
middleware.ts                # Route protection via NextAuth
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- A MySQL 8 (or MariaDB) database
- A Google OAuth client ID ([create one here](https://console.cloud.google.com/apis/credentials)), with this authorized redirect URI:
  `http://localhost:3000/api/auth/callback/google`

### Setup

```bash
git clone https://github.com/AongCho880/issue-tracker-app-NextJS.git
cd issue-tracker-app-NextJS
npm install

cp .env.example .env        # then fill in the values
npx prisma migrate deploy   # create the tables
npm run dev                 # http://localhost:3000
```

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | MySQL connection string, e.g. `mysql://user:pass@localhost:3306/issue_tracker` |
| `NEXTAUTH_URL` | Base URL of the app (`http://localhost:3000` in development) |
| `NEXTAUTH_SECRET` | A random secret; generate one with `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Lint with ESLint |
| `npx prisma studio` | Browse the database in the browser |

## 🗺️ Roadmap

- [x] Change an issue's status from the details page
- [ ] Filter the issue list by assignee
- [ ] Comments on issues
- [ ] Dark mode

## 👤 Author

**Aong Cho**: [GitHub @AongCho880](https://github.com/AongCho880)
