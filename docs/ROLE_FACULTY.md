# Role Documentation: Faculty / Project Guide (FACULTY)

---

## 1. Role Overview & Responsibilities
The **Faculty Member / Project Guide** acts as the academic supervisor and evaluator for assigned student projects. Key responsibilities include:
1. **Proposal Review & Decisioning:** Inspecting student project proposals, approving valid projects, or rejecting/requesting revisions with feedback.
2. **Project Supervision & Milestone Tracking:** Defining deliverables and target completion deadlines (Milestones), tracking progress, and approving completed deliverables.
3. **Review Meetings & Attendance:** Scheduling periodic project review sessions, taking individual student attendance with remarks, and documenting Minutes of Meeting (MoM).
4. **Assessment & Grading:** Performing periodic and final evaluations, awarding individual student marks/grades, and providing qualitative remarks.
5. **Profile & Expertise:** Maintaining faculty domain expertise tags (e.g. AI/ML, Cloud, IoT, Web Development) to facilitate automated guide allocation.

---

## 2. Faculty Workspace Navigation (UI Routes)

| URL Path | View Description |
|---|---|
| `/dashboard/faculty` | Guide dashboard with summary of assigned projects, pending approvals, and upcoming review meetings |
| `/dashboard/faculty/projects` | List of all assigned student projects with status filters and quick evaluation links |
| `/dashboard/faculty/projects/[id]` | Detailed project review view: Synopsis, documents, team roster, milestone timeline, and activity log |
| `/dashboard/faculty/projects/[id]/assess` | Assessment & Grading portal to evaluate individual group members with marks and rubrics |
| `/dashboard/faculty/meetings` | Meeting calendar and list of past & upcoming project review meetings |
| `/dashboard/faculty/meetings/[meetingId]` | Meeting details view for recording attendance, marking present/absent, and saving Minutes of Meeting (MoM) |
| `/dashboard/faculty/profile` | Faculty profile, designation, department, and technical expertise tags |

---

## 3. Dedicated Faculty Server Actions & API Endpoints

### Next.js Server Actions (`app/actions/faculty.ts`):
- `getFacultyDashboardStats(userId)`: Computes active projects, pending approvals, and upcoming 5 meetings.
- `approveProjectProposal(projectId, status)`: Approves (`APPROVED`) or rejects (`REJECTED`) a project proposal.
- `createMilestone(projectId, title, deadline)`: Adds a new milestone deliverable with a due date.
- `createMeeting(projectId, title, date)`: Schedules a review meeting for an assigned project.
- `markAttendance(meetingId, attendanceData)`: Records attendance (`isPresent: true/false`, `remarks`) for each team member.
- `saveMom(meetingId, minutes)`: Records and publishes official Minutes of Meeting.
- `gradeStudent(studentId, projectId, marks, comments)`: Upserts individual evaluation score and feedback.

### REST API Endpoints:
```
Projects & Milestones:
  [GET]   /api/projects                       - Get projects assigned to current guide
  [GET]   /api/projects/[projectId]           - Fetch detailed project data
  [POST]  /api/projects/[projectId]/approve   - Approve/Reject proposal with remarks
  [PATCH] /api/projects/[projectId]/milestones/[milestoneId] - Update milestone completion / marks

Meetings & Minutes:
  [GET]   /api/meetings                       - Get meetings for guide's projects
  [POST]  /api/meetings                       - Schedule new meeting
  [PUT]   /api/meetings/[id]                  - Update meeting details or minutes
  [DELETE]/api/meetings/[id]                  - Cancel scheduled meeting

Profile:
  [GET]   /api/settings/profile               - View faculty profile & expertise
  [PUT]   /api/settings/profile               - Update expertise tags & bio
  [PUT]   /api/settings/password              - Update password
```

---

## 4. Key Workflows & Request Flow Diagrams

### Workflow 4.1: Project Proposal Review Flow

```
[ Faculty Dashboard: /dashboard/faculty ]
       |
       | 1. Faculty views "Pending Approvals" badge
       | 2. Clicks on Project Proposal -> Navigates to /dashboard/faculty/projects/[id]
       | 3. Reviews Problem Statement, Project Type, and Team Members
       |
       v
[ Action: Click "Approve Project" or "Reject Proposal" ]
       |
       | 4. Invokes Server Action `approveProjectProposal(projectId, 'APPROVED' | 'REJECTED')`
       v
[ Server: app/actions/faculty.ts ]
       |
       | 5. Updates Prisma Project table: `status = 'APPROVED'`
       | 6. Calls `revalidatePath('/dashboard/faculty')`
       | 7. Writes to ActivityLog: "Project proposal approved by Guide [Name]"
       v
[ PostgreSQL Database ]
       |
       v
[ Student Group Dashboard: Status updates to APPROVED; Project work begins ]
```

---

### Workflow 4.2: Meeting Scheduling, Attendance & MoM Flow

```
[ Faculty UI: /dashboard/faculty/meetings ]
       |
       | 1. Click "Schedule New Meeting" -> Selects Project, Date, and Topic
       | 2. Calls Server Action `createMeeting(projectId, title, date)`
       v
[ System sends notification to all group members & creates Meeting entry ]
       |
       | --- On Meeting Day ---
       v
[ Faculty UI: /dashboard/faculty/meetings/[meetingId] ]
       |
       | 3. Marks attendance checkboxes (Present / Absent) for each student
       | 4. Enters Minutes of Meeting (MoM) discussion summary
       | 5. Submits form -> Invokes:
       |    - `markAttendance(meetingId, [{ studentId, isPresent, remarks }])`
       |    - `saveMom(meetingId, minutes)`
       v
[ Server & DB: app/actions/faculty.ts -> Prisma Transaction ]
       |
       | 6. Upserts `MeetingAttendance` rows for each student
       | 7. Updates `Meeting.minutes`
       v
[ Student Dashboard: Students view meeting records, attendance logs, and MoM feedback ]
```

---

### Workflow 4.3: Student Assessment & Grading Flow

```
[ Faculty UI: /dashboard/faculty/projects/[id]/assess ]
       |
       | 1. Guide opens individual rubric scorecard for each team member
       | 2. Inputs marks (out of 100) and qualitative evaluator comments
       | 3. Submits assessment
       v
[ Server Action: `gradeStudent(studentId, projectId, marks, comments)` ]
       |
       | 4. Prisma upserts `Grade` record
       | 5. Revalidates `/dashboard/faculty/projects` and student view
       v
[ PostgreSQL Database ]
       |
       v
[ Grades are permanently recorded and compiled into university report exports ]
```
