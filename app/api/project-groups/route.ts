import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { randomUUID } from "crypto";

export async function GET() {
    try {
        const groups = await prisma.projectGroup.findMany({
            include: {
                Project: {
                    include: { Type: true }
                },
                StudentProfile: {
                    include: { User: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        const formatted = groups.map(g => {
            const depts = Array.from(new Set(g.StudentProfile.map(s => s.department).filter(Boolean)));
            return {
                id: g.id,
                name: g.name,
                projectName: g.Project?.title || "No Project",
                members: g.StudentProfile.map(s => s.User.fullName).join(", "),
                memberIds: g.StudentProfile.map(s => s.id),
                memberCount: g.StudentProfile.length,
                department: depts.length > 0 ? depts.join(", ") : "N/A"
            };
        });

        return NextResponse.json(formatted);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch groups" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        if (!body.name || !body.name.trim()) {
            return NextResponse.json({ error: "Group name is required" }, { status: 400 });
        }

        // Validate members if provided
        if (body.members && Array.isArray(body.members) && body.members.length > 0) {
            if (body.members.length > 4) {
                return NextResponse.json({ error: "A project group can have a maximum of 4 members." }, { status: 400 });
            }

            const selectedStudents = await prisma.studentProfile.findMany({
                where: { id: { in: body.members } },
                select: { id: true, department: true }
            });

            const distinctDepts = Array.from(new Set(selectedStudents.map(s => s.department?.trim()).filter(Boolean)));
            if (distinctDepts.length > 1) {
                return NextResponse.json({
                    error: `All members in a project group must belong to the same department. Found students from multiple departments: ${distinctDepts.join(", ")}`
                }, { status: 400 });
            }
        }

        // Create group and assign members
        const group = await prisma.$transaction(async (tx) => {
            const newGroup = await tx.projectGroup.create({
                data: {
                    id: randomUUID(),
                    name: body.name.trim(),
                }
            });

            if (body.members && Array.isArray(body.members) && body.members.length > 0) {
                await tx.studentProfile.updateMany({
                    where: { id: { in: body.members } },
                    data: { groupId: newGroup.id }
                });
            }

            return newGroup;
        });

        return NextResponse.json(group);
    } catch (error) {
        console.error("Group create error", error);
        return NextResponse.json({ error: "Failed to create group" }, { status: 500 });
    }
}
