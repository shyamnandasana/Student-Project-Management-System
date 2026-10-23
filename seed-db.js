const { PrismaClient } = require('@prisma/client');
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
require('dotenv').config();

// Use the adapter-pg for Neon compatibility
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Starting seed process...');

  try {
    // 1. Project Types
    console.log('Upserting Project Types...');
    const projectTypes = [
      { id: 'type-major', name: 'MAJOR', description: 'Final year major projects' },
      { id: 'type-industry', name: 'Industry Project', description: 'Collaboration with external companies' },
      { id: 'type-inhouse', name: 'In-House Project', description: 'Department-led research projects' }
    ];

    for (const type of projectTypes) {
      await prisma.projectType.upsert({
        where: { name: type.name },
        update: { description: type.description },
        create: type
      });
    }

    // 2. Departments
    console.log('Upserting Departments...');
    const departments = [
      { id: 'dept-cse', name: 'Computer Science and Engineering', code: 'CSE' },
      { id: 'dept-ict', name: 'Information and Communication Technology', code: 'ICT' },
      { id: 'dept-me', name: 'Mechanical Engineering', code: 'ME' }
    ];

    for (const dept of departments) {
      await prisma.department.upsert({
        where: { code: dept.code },
        update: { name: dept.name },
        create: dept
      });
    }

    // 3. Admin User
    const hashedPass = '$2b$10$9gQemT8CRy42ISWJcgZZyOOdI8G4wxN9P3aoG5W6ZO5BW.EA0PcB.'; // "password123"

    console.log('Creating Admin User...');
    await prisma.user.upsert({
      where: { email: 'admin@spms.edu' },
      update: {},
      create: {
        id: 'admin-1',
        email: 'admin@spms.edu',
        password: hashedPass,
        fullName: 'System Administrator',
        role: 'ADMIN',
      }
    });

    // 4. Faculty and Profiles
    console.log('Creating Faculty Users and Profiles...');
    const facultyData = [
      { id: 'fac-1', email: 'fac1@darshan.ac.in', name: 'Dr. John Doe', dept: 'Computer Science and Engineering' },
      { id: 'fac-2', email: 'fac2@darshan.ac.in', name: 'Prof. Jane Smith', dept: 'Mechanical Engineering' }
    ];

    for (const f of facultyData) {
      const user = await prisma.user.upsert({
        where: { email: f.email },
        update: {},
        create: {
          id: f.id,
          email: f.email,
          password: hashedPass,
          fullName: f.name,
          role: 'FACULTY',
        }
      });

      await prisma.facultyProfile.upsert({
        where: { userId: user.id },
        update: { department: f.dept },
        create: {
          id: `fprof-${f.id}`,
          userId: user.id,
          department: f.dept,
          designation: 'Assistant Professor',
          expertise: ['C++', 'Java', 'Web Development']
        }
      });
    }

    // 5. Students and Profiles
    console.log('Creating Student Users and Profiles...');
    const studentData = [
      { id: 'std-1', email: 'std1@darshan.ac.in', name: 'Alice Johnson', idNum: '2101010101' },
      { id: 'std-2', email: 'std2@darshan.ac.in', name: 'Bob Wilson', idNum: '2101010102' },
      { id: 'std-3', email: 'std3@darshan.ac.in', name: 'Charlie Brown', idNum: '2101010103' }
    ];

    for (const s of studentData) {
      const user = await prisma.user.upsert({
        where: { email: s.email },
        update: {},
        create: {
          id: s.id,
          email: s.email,
          password: hashedPass,
          fullName: s.name,
          role: 'STUDENT',
        }
      });

      await prisma.studentProfile.upsert({
        where: { userId: user.id },
        update: { idNumber: s.idNum },
        create: {
          id: `sprof-${s.id}`,
          userId: user.id,
          idNumber: s.idNum,
          department: 'Computer Science and Engineering',
          batch: '2021-2025',
          isLeader: s.id === 'std-1'
        }
      });
    }

    // 6. Project Group
    console.log('Creating Project Group...');
    const group = await prisma.projectGroup.upsert({
      where: { id: 'group-1' },
      update: {},
      create: {
        id: 'group-1',
        name: 'The Innovators',
      }
    });

    // Link students to group
    console.log('Linking students to group...');
    for (const student of studentData) {
      const sProf = await prisma.studentProfile.findUnique({
        where: { userId: student.id }
      });
      if (sProf) {
        await prisma.studentProfile.update({
          where: { id: sProf.id },
          data: { groupId: group.id }
        });
      }
    }

    // Capture IDs for the project
    const majorType = await prisma.projectType.findUnique({ where: { name: 'MAJOR' } });
    const fac1 = await prisma.user.findUnique({ where: { email: 'fac1@darshan.ac.in' }, include: { FacultyProfile: true } });

    // 7. Project
    console.log('Creating Project...');
    try {
      await prisma.project.upsert({
        where: { groupId: group.id },
        update: {
          title: 'Smart Library Management',
          description: 'An AI-powered system to manage library resources efficiently.',
          guideId: fac1.FacultyProfile.id
        },
        create: {
          id: 'pj-1',
          title: 'Smart Library Management',
          description: 'An AI-powered system to manage library resources efficiently.',
          typeId: majorType.id,
          status: 'APPROVED',
          groupId: group.id,
          guideId: fac1.FacultyProfile.id
        }
      });
    } catch (prjError) {
      console.error('Failed to create project:', prjError);
      throw prjError;
    }

    // 8. Milestones
    console.log('Creating Milestones...');
    const milestonesList = [
      { id: 'ms-1', title: 'Proposal Submission', deadline: new Date('2026-04-01') },
      { id: 'ms-2', title: 'Design phase', deadline: new Date('2026-05-15') }
    ];

    for (const ms of milestonesList) {
      await prisma.milestone.upsert({
        where: { id: ms.id },
        update: { title: ms.title, deadline: ms.deadline },
        create: {
          ...ms,
          projectId: 'pj-1',
          isCompleted: ms.id === 'ms-1'
        }
      });
    }

    // 9. Tasks
    console.log('Creating Student Tasks...');
    await prisma.studentTask.createMany({
      data: [
        { studentId: 'sprof-std-1', title: 'Setup database', status: 'completed' },
        { studentId: 'sprof-std-2', title: 'UI Design', status: 'pending' }
      ],
      skipDuplicates: true
    });

    // 10. Documents
    console.log('Creating Documents...');
    const docs = [
      { id: 'doc-1', name: 'SRS Document', url: 'https://example.com/srs.pdf', type: 'REPORT' },
      { id: 'doc-2', name: 'Design Specs', url: 'https://example.com/design.pdf', type: 'DESIGN' }
    ];

    for (const doc of docs) {
      await prisma.document.upsert({
        where: { id: doc.id },
        update: {},
        create: {
          ...doc,
          projectId: 'pj-1'
        }
      });
    }

    // 11. Meetings
    console.log('Creating Meetings...');
    const meeting = await prisma.meeting.create({
      data: {
        projectId: 'pj-1',
        title: 'Initial Kickoff',
        date: new Date(),
        minutes: 'Discussed project scope and team roles.',
        Attendance: {
          create: [
            { studentId: 'sprof-std-1', isPresent: true, remarks: 'Leader' },
            { studentId: 'sprof-std-2', isPresent: true }
          ]
        }
      }
    });

    console.log('Seed process completed successfully!');
  } catch (error) {
    console.error('Error during seeding:', error);
    if (error.code) console.error('Error Code:', error.code);
    if (error.meta) console.error('Error Meta:', error.meta);
  } finally {
    await prisma.$disconnect();
    pool.end();
  }
}

main();
