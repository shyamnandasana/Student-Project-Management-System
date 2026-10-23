import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { format } from "date-fns"
import { MeetingDetailsClient } from "./MeetingDetailsClient"

async function getMeetingDetails(id: string) {
    return await prisma.meeting.findUnique({
        where: { id },
        include: {
            Project: {
                include: {
                    ProjectGroup: {
                        include: {
                            StudentProfile: {
                                include: {
                                    User: true
                                }
                            }
                        }
                    }
                }
            },
            Attendance: true
        }
    })
}

export default async function MeetingDetailsPage(props: { params: Promise<{ meetingId: string }> }) {
    const params = await props.params
    const meeting = await getMeetingDetails(params.meetingId)
    if (!meeting) notFound()

    const students = (meeting.Project?.ProjectGroup?.StudentProfile || []).map(student => {
        const record = meeting.Attendance.find(a => a.studentId === student.id)
        return {
            studentId: student.id,
            name: student.User?.fullName || "Student",
            idNumber: student.idNumber || "",
            isPresent: record ? record.isPresent : true,
            remarks: record?.remarks || ""
        }
    })

    return (
        <MeetingDetailsClient
            meetingId={meeting.id}
            meetingTitle={meeting.title}
            projectTitle={meeting.Project?.title || "Project"}
            formattedDate={format(new Date(meeting.date), "PPP p")}
            meetingDateISO={meeting.date.toISOString()}
            initialMinutes={meeting.minutes || ""}
            initialStudents={students}
        />
    )
}
