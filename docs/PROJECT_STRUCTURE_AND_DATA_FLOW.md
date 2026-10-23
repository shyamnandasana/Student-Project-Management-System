# Student Project Management System (SPMS)
## System Architecture, Directory Structure & End-to-End Data Flow

---

## 1. System Overview
The **Student Project Management System (SPMS)** is a full-stack Next.js application designed to streamline academic project administration, supervision, and tracking in engineering/academic institutions. It supports three distinct user roles:
1. **Admin / Coordinator:** Manages academic years, departments, project types, user rosters, automated guide allocations, and university-level reporting.
2. **Faculty / Project Guide:** Reviews proposals, tracks milestone deadlines, conducts review meetings, tracks attendance, assigns tasks, and evaluates/grades students.
3. **Student:** Forms project teams, submits proposals, tracks project progress, checks task assignments, submits milestone deliverables, and logs meeting attendances.

---

## 2. Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Framework** | Next.js 15+ (App Router) | Server-Side Rendering (SSR), Server Components, Route Handlers, and Server Actions |
| **Language** | TypeScript | Strong typing across client, server, and database queries |
| **Database & ORM** | PostgreSQL & Prisma ORM | Relational data persistence with strict foreign keys and migrations |
| **Authentication** | JWT (jose) in HttpOnly Cookies | Secure token-based session handling with Edge Middleware verification |
| **Password Security** | bcryptjs | Salted hashing for credential storage |
| **Styling** | Vanilla CSS / Tailwind CSS / Modern CSS Modules | Responsive glassmorphic layout and role-specific dashboards |
| **Icons & UI** | Lucide React | Modern icon set for dashboard navigation and actions |

---

## 3. Project Directory Structure

```
Student-Project-Management-System/
├── app/                                 # Next.js App Router root
│   ├── actions/                         # Next.js Server Actions (mutation logic)
│   │   ├── faculty.ts                   # Faculty actions (grading, attendance, meetings)
│   │   └── student.ts                   # Student actions (group creation, tasks, proposals)
│   ├── api/                             # REST API Route Handlers
│   │   ├── academic-years/              # Academic year CRUD endpoints
│   │   ├── admin/                       # Admin statistics & global search
│   │   ├── allocations/                 # Manual and automated guide allocations
│   │   ├── departments/                 # Department management endpoints
│   │   ├── login/                       # User authentication endpoint
│   │   ├── logout/                      # User logout endpoint
│   │   ├── meetings/                    # Project meeting scheduling & management
│   │   ├── messages/                    # Project messaging & discussions
│   │   ├── notifications/               # In-app notifications
│   │   ├── project-groups/              # Student group formation & member management
│   │   ├── project-types/               # Project categories (Major, Minor, IDP, UDP)
│   │   ├── projects/                    # Project lifecycle, approvals & milestones
│   │   ├── reports/                     # Report generation & Excel/CSV export
│   │   ├── settings/                    # User profile and password management
│   │   ├── staff/                       # Faculty/Staff profile administration
│   │   ├── students/                    # Student records administration
│   │   └── upload/                      # File uploads (synopsis, reports, avatars)
│   ├── dashboard/                       # Protected Role-Based Dashboard Pages
│   │   ├── layout.tsx                   # Common dashboard shell (sidebar, topbar, auth check)
│   │   ├── admin/                       # Admin workspace
│   │   │   ├── allocations/             # Guide allocation interface & auto-assigner
│   │   │   ├── master-data/             # Departments, academic years, project types
│   │   │   ├── projects/                # All college projects & approval status
│   │   │   ├── reports/                 # Departmental statistics & export tools
│   │   │   ├── search/                  # Global search engine
│   │   │   ├── settings/                # System & admin preferences
│   │   │   └── page.tsx                 # Admin Overview & KPI metrics
│   │   ├── faculty/                     # Faculty / Guide workspace
│   │   │   ├── meetings/                # Scheduled review meetings & attendance log
│   │   │   ├── profile/                 # Guide profile & domain expertise
│   │   │   ├── projects/                # Assigned projects, milestone review & grading
│   │   │   └── page.tsx                 # Guide Overview & pending action items
│   │   └── student/                     # Student workspace
│   │       ├── group/                   # Team formation & member invites
│   │       ├── meetings/                # Review meetings timeline & minutes
│   │       ├── profile/                 # Student enrollment & details
│   │       ├── project/                 # Active project overview & documents
│   │       ├── proposal/                # Project idea submission form
│   │       ├── tasks/                   # Task board (pending / completed)
│   │       └── page.tsx                 # Student Overview & deadline tracker
│   ├── login/                           # Public authentication portal
│   │   └── page.tsx
│   ├── globals.css                      # Global styles and theme tokens
│   ├── layout.tsx                       # Root HTML and metadata layout
│   └── page.tsx                         # Landing / Redirect page
├── components/                          # Reusable UI & Client Components
├── docs/                                # Project Architecture & Role Documentation
│   ├── PROJECT_STRUCTURE_AND_DATA_FLOW.md
│   ├── ROLE_ADMIN.md
│   ├── ROLE_FACULTY.md
│   └── ROLE_STUDENT.md
├── lib/                                 # Shared Server & Client Utilities
│   ├── activity.ts                      # Project audit activity logger
│   ├── auth.ts                          # JWT sign, verify, and cookie helpers
│   ├── prisma.ts                        # Singleton Prisma Client instance
│   └── utils.ts                         # General utility helpers
├── middleware.ts                        # Edge Middleware for route protection & RBAC
├── prisma/
│   └── schema.prisma                    # Complete database schema & relations
├── public/                              # Static public assets & uploaded files
├── seed-db.js                           # Database seed script for test accounts
├── next.config.ts                       # Next.js configuration
├── package.json                         # Project dependencies and npm scripts
└── tsconfig.json                        # TypeScript configuration
```

---

## 4. Database Models & Schema Relationships

```
                     +-------------------+
                     |       User        |
                     +-------------------+
                     | id (PK)           |
                     | email (Unique)    |
                     | password (Hash)   |
                     | role (ENUM)       |
                     +---------+---------+
                               |
            +------------------+------------------+
            | 1:1                                 | 1:1
+-----------v------------+            +-----------v------------+
|     StudentProfile     |            |     FacultyProfile     |
+------------------------+            +------------------------+
| id (PK)                |            | id (PK)                |
| userId (FK -> User)    |            | userId (FK -> User)    |
| idNumber (Enrollment)  |            | department             |
| department             |            | designation            |
| groupId (FK -> Group)  |            | expertise []           |
+-----------+------------+            +-----------+------------+
            |                                     |
            | N:1                                 | 1:N (Guide)
+-----------v------------+            +-----------v------------+
|      ProjectGroup      | 1:1        |        Project         |
+------------------------+----------->+------------------------+
| id (PK)                |            | id (PK)                |
| name                   |            | title                  |
| createdAt              |            | description            |
+------------------------+            | status (PROPOSED/APPR) |
                                      | groupId (FK -> Group)  |
                                      | guideId (FK -> Faculty)|
                                      | typeId  (FK -> Type)   |
                                      +---+----+----+----+-----+
                                          |    |    |    |
        +---------------------------------+    |    |    +--------------------+
        | 1:N                                  |    | 1:N                     | 1:N
+-------v--------+                    +--------v-+  +---------v------+   +----v-----------+
|   Milestone    |                    | Meeting  |  |    Document    |   |     Grade      |
+----------------+                    +----------+  +----------------+   +----------------+
| id (PK)        |                    | id (PK)  |  | id (PK)        |   | id (PK)        |
| projectId (FK) |                    | date     |  | projectId (FK) |   | projectId (FK) |
| title          |                    | minutes  |  | url / type     |   | studentId (FK) |
| isCompleted    |                    +----+-----+  +----------------+   | marks / comment|
+----------------+                         |                             +----------------+
                                           | 1:N
                                 +---------v-----------+
                                 |  MeetingAttendance  |
                                 +---------------------+
                                 | meetingId (FK)      |
                                 | studentId (FK)      |
                                 | isPresent (Boolean) |
                                 +---------------------+
```

---

## 5. Global Request & Authentication Flow

```
[ User Browser ]
       |
       | 1. HTTP Request (e.g. /dashboard/faculty/projects)
       v
[ Next.js Edge Middleware (middleware.ts) ]
       |
       |--- Token missing? ---------------------> Redirect to /login
       |--- Invalid JWT signature? -------------> Redirect to /login
       |--- Role mismatch (e.g. STUDENT on /admin) -> Redirect to /login
       |
       v (Authorized)
[ Next.js App Router (Page / API Route / Server Action) ]
       |
       | 2. Fetch/Mutate DB using Prisma Client (@/lib/prisma.ts)
       v
[ PostgreSQL Database ]
       |
       | 3. Return query results
       v
[ React Server Components (RSC) / JSON Response ]
       |
       | 4. Render HTML / Update Client UI
       v
[ User Browser ]
```

---

## 6. Audit & Activity Logging
Every critical action in the system (e.g., project proposal submission, guide assignment, approval/rejection, milestone completion, meeting notes update) is logged via `lib/activity.ts` into the `ActivityLog` table. This creates an unalterable history trail visible to administrators, guides, and group members.
