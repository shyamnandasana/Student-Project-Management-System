# Role Documentation: System Administrator / Project Coordinator (ADMIN)

---

## 1. Role Overview & Responsibilities
The **Admin / Coordinator** holds supreme administrative authority over the system. The primary responsibilities include:
1. **Master Data Configuration:** Defining departments, academic years, and project categories/types (Major, Minor, IDP, UDP).
2. **User & Roster Management:** Onboarding faculty members and registering/importing students with their enrollment numbers and department associations.
3. **Guide Allocation Engine:** Manually allocating or triggering algorithm-based auto-allocation of faculty guides to student project groups based on domain match and workload balance.
4. **Project Oversight & Status Tracking:** Monitoring project proposals, approval states across departments, milestones, and guide-student interactions.
5. **Analytics & Reporting:** Generating comprehensive institutional reports and exporting progress matrices to Excel (.xlsx) or CSV formats.

---

## 2. Admin Workspace Navigation (UI Routes)

| URL Path | View Description |
|---|---|
| `/dashboard/admin` | Executive Overview with KPI cards (total projects, active groups, guide workload, pending approvals) |
| `/dashboard/admin/master-data` | Master records manager (Academic Years, Departments, Project Types) |
| `/dashboard/admin/allocations` | Manual & automated guide allocation dashboard |
| `/dashboard/admin/projects` | Global project registry with status filters (PROPOSED, APPROVED, IN_PROGRESS, COMPLETED, REJECTED) |
| `/dashboard/admin/projects/[id]` | Comprehensive project inspection page with activity log, team members, documents, and meetings |
| `/dashboard/admin/reports` | Analytical graphs and report export wizard (.xlsx / .csv) |
| `/dashboard/admin/search` | Global instant search across students, staff, projects, and groups |
| `/dashboard/admin/settings` | Administrator profile and security settings |

---

## 3. Dedicated Admin API Endpoints

```
Authentication & Stats:
  [POST]   /api/login                     - Admin login session creation
  [GET]    /api/logout                    - End session
  [GET]    /api/admin/stats               - Dashboard analytical metrics
  [GET]    /api/admin/search              - Global search across all entities

Master Data Management:
  [GET]    /api/academic-years            - List academic calendar years
  [POST]   /api/academic-years            - Create academic calendar year
  [PUT]    /api/academic-years/[id]       - Update academic year
  [DELETE] /api/academic-years/[id]       - Remove academic year
  [GET]    /api/departments               - List all departments
  [POST]   /api/departments               - Create department
  [PUT]    /api/departments/[id]          - Update department details
  [DELETE] /api/departments/[id]          - Remove department
  [GET]    /api/project-types             - List project types/categories
  [POST]   /api/project-types             - Create project category
  [PUT]    /api/project-types             - Update project category
  [DELETE] /api/project-types             - Delete project category

User & Roster Management:
  [GET]    /api/students                         - Fetch student directory (with department/semester filter)
  [POST]   /api/students                  - Register single or batch students
  [GET]    /api/students/[id]             - Inspect student details
  [PUT]    /api/students/[id]             - Update student profile
  [DELETE] /api/students/[id]             - Delete student record
  [GET]    /api/staff                     - Fetch faculty directory
  [POST]   /api/staff                     - Create faculty account with designation/department
  [PUT]    /api/staff/[id]                - Update faculty record
  [DELETE] /api/staff/[id]                - Delete faculty account

Allocations & Project Oversight:
  [GET]    /api/allocations               - View current guide allocations
  [POST]   /api/allocations               - Manually link guide to project group
  [POST]   /api/allocations/auto          - Run automated guide allocation algorithm
  [GET]    /api/projects                  - List all projects across institution
  [GET]    /api/projects/[projectId]      - Inspect project details and submissions
  [DELETE] /api/projects/[projectId]      - Administrative deletion of project
  [GET]    /api/reports                   - Departmental progress summary
  [GET]    /api/reports/export            - Download report spreadsheet
```

---

## 4. Key Workflows & Request Flow Diagrams

### Workflow 4.1: Guide Auto-Allocation Request Flow

```
[ Admin UI: /dashboard/admin/allocations ]
       |
       | 1. User clicks "Run Auto-Allocation" (selects Academic Year & Department)
       | 2. POST /api/allocations/auto { departmentId, academicYearId }
       v
[ Route Handler: app/api/allocations/auto/route.ts ]
       |
       | 3. Query all unallocated ProjectGroups with status 'PROPOSED' / 'APPROVED'
       | 4. Query all FacultyProfiles in the selected department
       | 5. Execute load balancing / domain matching algorithm:
       |    - Match project technology tags with faculty expertise
       |    - Assign projects evenly to prevent guide overload
       | 6. Batch update `Project.guideId` via Prisma Transaction
       | 7. Create ActivityLog entries for each allocation
       v
[ PostgreSQL Database ]
       |
       | 8. Commit transaction
       v
[ Response: 200 OK with allocation summary count ]
       |
       v
[ Admin UI: Updates allocation table and status badges in real-time ]
```

---

### Workflow 4.2: Master Data Setup & Roster Onboarding

```
[ Admin UI: /dashboard/admin/master-data ]
       |
       | 1. Create Academic Year (e.g. 2025-2026, slug: 2025-26)
       |    -> POST /api/academic-years
       |
       | 2. Create Departments (e.g. CSE, IT, ME, CE)
       |    -> POST /api/departments
       |
       | 3. Create Project Types (e.g. Major Project, Minor Project, IDP, UDP)
       |    -> POST /api/project-types
       |
       | 4. Register Faculty Accounts with expertise tags
       |    -> POST /api/staff
       |
       | 5. Register Student Roster with enrollment numbers & batches
       |    -> POST /api/students
       v
[ System is ready for student team formation and project proposal submissions ]
```
