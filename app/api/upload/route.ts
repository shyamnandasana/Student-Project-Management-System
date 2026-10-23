import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { type, csvData, defaultPassword = "password123" } = body;

        if (!csvData || !type) {
            return NextResponse.json({ success: false, message: "Missing data" }, { status: 400 });
        }

        const lines = csvData.trim().split('\n');
        const results = {
            success: 0,
            failed: 0,
            errors: [] as string[]
        };

        // Fetch existing valid departments from the database
        const existingDepartments = await prisma.department.findMany();

        for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || trimmedLine.startsWith('#')) continue;

            const parts = trimmedLine.split(',').map((p: string) => p.trim());

            // Basic validation
            if (parts.length < 3) {
                results.failed++;
                results.errors.push(`Invalid format (at least Name, Email, Department required): ${trimmedLine}`);
                continue;
            }

            try {
                const name = parts[0];
                const email = parts[1];
                const inputDept = parts[2];

                if (!name || !email || !inputDept) {
                    results.failed++;
                    results.errors.push(`Missing Name, Email, or Department: ${trimmedLine}`);
                    continue;
                }

                // Validate that the department exists in the database
                const matchedDept = existingDepartments.find(
                    d => d.code.toLowerCase() === inputDept.toLowerCase() || d.name.toLowerCase() === inputDept.toLowerCase()
                );

                if (!matchedDept) {
                    results.failed++;
                    results.errors.push(`Department "${inputDept}" does not exist in database. Please create it in Master Data first.`);
                    continue;
                }

                const department = matchedDept.code;

                // Check existing
                const existing = await prisma.user.findUnique({ where: { email } });
                if (existing) {
                    results.failed++;
                    results.errors.push(`Email already exists: ${email}`);
                    continue;
                }

                if (type === 'student') {
                    const batch = parts[3] || '2024';
                    let idNumber = parts[4];
                    let rowPassword = parts[5];

                    // If only 5 columns provided, check if 5th is password or ID Number
                    if (parts.length === 5) {
                        idNumber = parts[4];
                    }

                    if (!idNumber || idNumber.trim() === '') {
                        idNumber = randomUUID().substring(0, 8).toUpperCase();
                    }

                    const rawPassword = (rowPassword && rowPassword.trim() !== '') ? rowPassword : defaultPassword;
                    const hashedPassword = await hashPassword(rawPassword || "password123");

                    // Create Student
                    await prisma.user.create({
                        data: {
                            id: randomUUID(),
                            fullName: name,
                            email: email,
                            password: hashedPassword,
                            role: 'STUDENT',
                            StudentProfile: {
                                create: {
                                    id: randomUUID(),
                                    idNumber: idNumber.trim(),
                                    department: department,
                                    batch: batch
                                }
                            }
                        }
                    });
                } else {
                    // Create Faculty / Staff
                    const roleInput = (parts[3] || '').toUpperCase();
                    const isTargetAdmin = roleInput === 'ADMIN';
                    const rowPassword = parts[4];

                    const rawPassword = (rowPassword && rowPassword.trim() !== '') ? rowPassword : defaultPassword;
                    const hashedPassword = await hashPassword(rawPassword || "password123");

                    await prisma.user.create({
                        data: {
                            id: randomUUID(),
                            fullName: name,
                            email: email,
                            password: hashedPassword,
                            role: isTargetAdmin ? 'ADMIN' : 'FACULTY',
                            FacultyProfile: !isTargetAdmin ? {
                                create: {
                                    id: randomUUID(),
                                    department: department,
                                    designation: 'FACULTY',
                                    expertise: []
                                }
                            } : undefined
                        }
                    });
                }
                results.success++;

            } catch (err: any) {
                results.failed++;
                results.errors.push(`Error processing ${trimmedLine}: ${err.message}`);
            }
        }

        return NextResponse.json({
            success: true,
            message: `Processed ${lines.length} records. Success: ${results.success}, Failed: ${results.failed}`,
            details: results.errors
        });

    } catch (error) {
        console.error("Bulk upload error:", error);
        return NextResponse.json({ success: false, message: "Server error during upload" }, { status: 500 });
    }
}
