
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, members } = body;

        if (name !== undefined && !name.trim()) {
            return NextResponse.json({ error: "Group name cannot be empty" }, { status: 400 });
        }

        // Validate members if provided
        if (members && Array.isArray(members) && members.length > 0) {
            if (members.length > 4) {
                return NextResponse.json({ error: "A project group can have a maximum of 4 members." }, { status: 400 });
            }

            const selectedStudents = await prisma.studentProfile.findMany({
                where: { id: { in: members } },
                select: { id: true, department: true }
            });

            const distinctDepts = Array.from(new Set(selectedStudents.map(s => s.department?.trim()).filter(Boolean)));
            if (distinctDepts.length > 1) {
                return NextResponse.json({
                    error: `All members in a project group must belong to the same department. Found students from multiple departments: ${distinctDepts.join(", ")}`
                }, { status: 400 });
            }
        }

        // Transaction to update group name and members
        const group = await prisma.$transaction(async (tx) => {
            // 1. Update Group Name
            const updatedGroup = await tx.projectGroup.update({
                where: { id },
                data: {
                    ...(name ? { name: name.trim() } : {})
                }
            });

            // 2. Update Members (if provided)
            if (members && Array.isArray(members)) {
                // First, remove all members from this group
                await tx.studentProfile.updateMany({
                    where: { groupId: id },
                    data: { groupId: null }
                });

                // Then, add the selected members
                if (members.length > 0) {
                    await tx.studentProfile.updateMany({
                        where: { id: { in: members } },
                        data: { groupId: id }
                    });
                }
            }

            return updatedGroup;
        });

        return NextResponse.json(group);
    } catch (error: any) {
        console.error("Group update error", error);
        return NextResponse.json({ error: "Failed to update group" }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        // Disconnect students before deleting group to avoid key constraints if not cascading
        await prisma.studentProfile.updateMany({
            where: { groupId: id },
            data: { groupId: null }
        });

        await prisma.projectGroup.delete({
            where: { id }
        });

        return NextResponse.json({ message: "Group deleted" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete group", details: error }, { status: 500 });
    }
}
