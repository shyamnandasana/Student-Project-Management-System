# Role Documentation: Student (STUDENT)

---

## 1. Role Overview & Responsibilities
The **Student** is the central beneficiary of the platform. Key responsibilities include:
1. **Group Formation & Leadership:** Creating a project group (becoming Group Leader) and adding peers using their university Enrollment / ID Number (up to 4 members).
2. **Project Proposal Submission:** Formulating project ideas, selecting the Project Type (e.g. Major, Minor, IDP, UDP), and submitting the initial synopsis.
3. **Task & Action Item Management:** Maintaining a personal task checklist (pending / completed) to demonstrate continuous progress.
4. **Deliverable & Document Submissions:** Uploading project proposals, SRS, architecture diagrams, intermediate reports, and final code archives to the project repository.
5. **Meeting Attendance & Minutes:** Tracking scheduled guide meetings, attending reviews, and verifying recorded attendance and Minutes of Meeting (MoM).
6. **Milestone Tracking:** Submitting work against faculty-defined milestone deadlines.

---

## 2. Student Workspace Navigation (UI Routes)

| URL Path | View Description |
|---|---|
| `/dashboard/student` | Student Dashboard: Project status banner, active milestones, pending tasks, and next scheduled meeting |
| `/dashboard/student/group` | Group Management: Create group, view team roster, and add members via Enrollment ID (Leader only) |
| `/dashboard/student/proposal` | Proposal Wizard: Submit initial project title, abstract, problem statement, and category |
| `/dashboard/student/project` | Project Hub: Document repository (upload/delete files), guide contact info, and activity log |
| `/dashboard/student/tasks` | Task Board: Add, complete, and manage individual development tasks |
| `/dashboard/student/meetings` | Meeting History: List of scheduled supervision meetings, attendance status, and MoM remarks |
| `/dashboard/student/profile` | Student profile: View enrollment number, department, semester, and batch details |

---

## 3. Dedicated Student Server Actions & API Endpoints

### Next.js Server Actions (`app/actions/student.ts`):
- `getStudentDashboardStats(userId)`: Fetches project details, tasks, pending task counts, upcoming meetings, and leader status.
- `createProjectGroup(userId, groupName)`: Creates a new project group and marks the creator as `isLeader: true`.
- `addMemberToGroup(leaderUserId, memberIdNumber)`: Allows group leader to add enrolled peers by ID Number (max 4 members).
- `submitProjectProposal(userId, { title, description, typeId })`: Submits project proposal linked to the student's group with `status: "PROPOSED"`.
- `uploadProjectFile(userId, projectId, formData)`: Securely handles multipart file uploads to `/public/uploads/` and logs Document record in Prisma.
- `deleteProjectFile(userId, documentId)`: Verifies project membership, removes file from disk, and deletes database record.
- `createTask(userId, title)`: Adds an individual task to the student's task board.
- `updateTaskStatus(taskId, status)`: Toggles task state (`pending` <-> `completed`).
- `deleteTask(taskId)`: Removes a task from the board.
- `getStudentTasks(userId)`: Returns all tasks for the student ordered by creation date.

### REST API Endpoints:
```
Group & Proposal:
  [GET]   /api/project-groups               - Check group status
  [POST]  /api/project-groups               - Form group
  [POST]  /api/projects                     - Submit project proposal

Documents & Uploads:
  [POST]  /api/upload                       - Upload project documents/synopsis

Meetings & Discussions:
  [GET]   /api/meetings                     - View upcoming and past meetings
  [GET]   /api/messages                     - View team/guide messages
  [POST]  /api/messages                     - Send message to project group

Notifications & Profile:
  [GET]   /api/notifications                - View system notifications (approvals, meeting alerts)
  [PATCH] /api/notifications                - Mark notifications as read
  [GET]   /api/settings/profile             - View profile details
  [PUT]   /api/settings/password            - Change account password
```

---

## 4. Key Workflows & Request Flow Diagrams

### Workflow 4.1: Group Creation & Peer Onboarding Flow

```
[ Student UI: /dashboard/student/group ]
       |
       | 1. Student enters Group Name -> clicks "Create Group"
       | 2. Calls Server Action `createProjectGroup(userId, groupName)`
       v
[ Server: app/actions/student.ts ]
       |
       | 3. Creates `ProjectGroup` record
       | 4. Links student to group and sets `studentProfile.isLeader = true`
       | 5. Revalidates `/dashboard/student`
       v
[ Leader Adds Teammates ]
       |
       | 6. Leader enters peer's Enrollment ID (e.g. "21010101001")
       | 7. Calls Server Action `addMemberToGroup(leaderUserId, memberIdNumber)`
       | 8. Verifies max member cap (<= 4) and links peer to `groupId`
       v
[ PostgreSQL Database ]
       |
       v
[ All group members now see the shared group workspace ]
```

---

### Workflow 4.2: Project Proposal Submission Flow

```
[ Leader UI: /dashboard/student/proposal ]
       |
       | 1. Leader selects Project Type (e.g., "Major Project")
       | 2. Enters Project Title and Abstract Description
       | 3. Submits Proposal Form
       v
[ Server Action: `submitProjectProposal(userId, { title, description, typeId })` ]
       |
       | 4. Checks if group already has an active project
       | 5. Creates `Project` in database with `status = "PROPOSED"`
       | 6. Creates `ActivityLog` entry: "Project proposal submitted"
       v
[ Status updates on Student Dashboard to "Pending Guide / Admin Review" ]
```

---

### Workflow 4.3: Deliverables & Document Upload Flow

```
[ Student UI: /dashboard/student/project ]
       |
       | 1. Student selects file (PDF / DOCX / ZIP) and chooses Document Type (e.g. "Synopsis", "SRS")
       | 2. Submits upload form via `uploadProjectFile(userId, projectId, formData)`
       v
[ Server: app/actions/student.ts ]
       |
       | 3. Validates student belongs to `projectId`
       | 4. Writes file to `public/uploads/<unique-timestamp-filename>`
       | 5. Creates `Document` row in database: { name, url, type, projectId }
       | 6. Revalidates `/dashboard/student/project`
       v
[ Both Student and Faculty Guide can instantly view and download the uploaded document ]
```
