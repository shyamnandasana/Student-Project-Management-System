"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { saveMom, markAttendance } from "@/app/actions/faculty"
import { toast } from "sonner"
import { FileText, Users, Save, Loader2, CheckCircle2, XCircle, ArrowLeft, Lock, Clock } from "lucide-react"
import Link from "next/link"

interface StudentAttendanceItem {
    studentId: string
    name: string
    idNumber: string
    isPresent: boolean
    remarks: string
}

interface MeetingDetailsClientProps {
    meetingId: string
    meetingTitle: string
    projectTitle: string
    formattedDate: string
    meetingDateISO: string
    initialMinutes: string
    initialStudents: StudentAttendanceItem[]
}

export function MeetingDetailsClient({
    meetingId,
    meetingTitle,
    projectTitle,
    formattedDate,
    meetingDateISO,
    initialMinutes,
    initialStudents
}: MeetingDetailsClientProps) {
    const [minutes, setMinutes] = useState(initialMinutes)
    const [students, setStudents] = useState<StudentAttendanceItem[]>(initialStudents)
    const [isSavingMinutes, setIsSavingMinutes] = useState(false)
    const [isSavingAttendance, setIsSavingAttendance] = useState(false)

    // Check if the meeting has started/passed
    const isMeetingStarted = new Date() >= new Date(meetingDateISO)

    const handleSaveMinutes = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSavingMinutes(true)
        try {
            const res = await saveMom(meetingId, minutes)
            if (res && !res.success) {
                toast.error(res.error || "Failed to save meeting discussion")
            } else {
                toast.success("Meeting discussion / minutes saved successfully!")
            }
        } catch (error) {
            console.error(error)
            toast.error("Failed to save meeting discussion")
        } finally {
            setIsSavingMinutes(false)
        }
    }

    const handleToggleAttendance = (studentId: string, isPresent: boolean) => {
        if (!isMeetingStarted) return
        setStudents(prev =>
            prev.map(s => (s.studentId === studentId ? { ...s, isPresent } : s))
        )
    }

    const handleRemarksChange = (studentId: string, remarks: string) => {
        if (!isMeetingStarted) return
        setStudents(prev =>
            prev.map(s => (s.studentId === studentId ? { ...s, remarks } : s))
        )
    }

    const handleMarkAll = (isPresent: boolean) => {
        if (!isMeetingStarted) return
        setStudents(prev => prev.map(s => ({ ...s, isPresent })))
    }

    const handleSaveAttendance = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!isMeetingStarted) {
            toast.error("Attendance can only be recorded on or after the scheduled meeting date.")
            return
        }

        setIsSavingAttendance(true)
        try {
            const payload = students.map(s => ({
                studentId: s.studentId,
                isPresent: s.isPresent,
                remarks: s.remarks
            }))

            const res = await markAttendance(meetingId, payload)
            if (res && !res.success) {
                toast.error(res.error || "Failed to save attendance")
            } else {
                toast.success("Attendance records saved successfully!")
            }
        } catch (error) {
            console.error(error)
            toast.error("Failed to save attendance")
        } finally {
            setIsSavingAttendance(false)
        }
    }

    const presentCount = students.filter(s => s.isPresent).length

    return (
        <div className="p-6 space-y-6 animate-fade-in text-foreground max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3">
                        <Button asChild variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-foreground">
                            <Link href="/dashboard/faculty/meetings">
                                <ArrowLeft className="h-4 w-4 mr-1" /> Back
                            </Link>
                        </Button>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                            {meetingTitle}
                        </h1>
                    </div>
                    <p className="text-muted-foreground mt-2 flex items-center gap-2">
                        <span className="font-semibold text-slate-200">{projectTitle}</span>
                        <span>•</span>
                        <Clock className="h-4 w-4 text-cyan-400 inline" />
                        <span>{formattedDate}</span>
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Minutes of Meeting / Discussion */}
                <Card className="glass-modern border-cyan-500/20 flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <FileText className="h-5 w-5 text-cyan-400" />
                            Meeting Discussion & Minutes
                        </CardTitle>
                        <CardDescription>
                            Record discussion points, key decisions, and action items from this meeting.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <form onSubmit={handleSaveMinutes} className="flex-1 flex flex-col justify-between space-y-4">
                            <Textarea
                                value={minutes}
                                onChange={e => setMinutes(e.target.value)}
                                className="min-h-[260px] bg-slate-900/60 border-cyan-500/20 text-slate-100 placeholder:text-slate-500 focus-visible:ring-cyan-500/50 resize-y font-normal"
                                placeholder="Write the meeting minutes, discussion summary, and next steps for the students..."
                            />
                            <Button
                                type="submit"
                                disabled={isSavingMinutes}
                                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/20 font-medium cursor-pointer"
                            >
                                {isSavingMinutes ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving Discussion...
                                    </>
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" /> Save Meeting Discussion
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Attendance */}
                <Card className="glass-modern border-purple-500/20 flex flex-col">
                    <CardHeader className="flex flex-row items-start justify-between pb-3">
                        <div>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Users className="h-5 w-5 text-purple-400" />
                                Student Attendance
                            </CardTitle>
                            <CardDescription>
                                Mark student presence and add individual review remarks.
                            </CardDescription>
                        </div>
                        {students.length > 0 && isMeetingStarted && (
                            <Badge variant="outline" className="border-purple-500/30 text-purple-300">
                                {presentCount}/{students.length} Present
                            </Badge>
                        )}
                        {!isMeetingStarted && (
                            <Badge variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/30 flex items-center gap-1">
                                <Lock className="h-3 w-3" /> Upcoming Meeting
                            </Badge>
                        )}
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                        {students.length === 0 ? (
                            <div className="py-12 text-center text-muted-foreground">
                                No students assigned to this project group.
                            </div>
                        ) : (
                            <form onSubmit={handleSaveAttendance} className="space-y-4 flex-1 flex flex-col justify-between">
                                {!isMeetingStarted ? (
                                    <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
                                        <Lock className="h-4 w-4 shrink-0 text-amber-400" />
                                        <span>
                                            Attendance is locked. You can record student attendance once the meeting date and time has arrived (<strong>{formattedDate}</strong>).
                                        </span>
                                    </div>
                                ) : (
                                    <div className="flex justify-end gap-2 pb-1">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleMarkAll(true)}
                                            className="h-7 text-xs border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-400"
                                        >
                                            <CheckCircle2 className="h-3 w-3 mr-1" /> All Present
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleMarkAll(false)}
                                            className="h-7 text-xs border-red-500/30 hover:bg-red-500/10 text-red-400"
                                        >
                                            <XCircle className="h-3 w-3 mr-1" /> All Absent
                                        </Button>
                                    </div>
                                )}

                                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                                    {students.map(student => (
                                        <div
                                            key={student.studentId}
                                            className={`p-3.5 rounded-lg border transition-all ${
                                                !isMeetingStarted
                                                    ? "bg-slate-900/30 border-slate-800 opacity-60"
                                                    : student.isPresent
                                                    ? "bg-slate-900/60 border-emerald-500/20"
                                                    : "bg-slate-900/40 border-slate-800 opacity-75"
                                            }`}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-3">
                                                    <Checkbox
                                                        id={`present-${student.studentId}`}
                                                        checked={student.isPresent}
                                                        disabled={!isMeetingStarted}
                                                        onCheckedChange={checked =>
                                                            handleToggleAttendance(student.studentId, checked === true)
                                                        }
                                                        className="data-[state=checked]:bg-emerald-500 border-slate-600 disabled:opacity-50"
                                                    />
                                                    <div>
                                                        <Label
                                                            htmlFor={`present-${student.studentId}`}
                                                            className={`font-medium text-sm text-slate-100 ${
                                                                isMeetingStarted ? "cursor-pointer" : "cursor-not-allowed"
                                                            }`}
                                                        >
                                                            {student.name}
                                                        </Label>
                                                        <span className="text-xs text-slate-400 ml-2">
                                                            ({student.idNumber})
                                                        </span>
                                                    </div>
                                                </div>
                                                <Badge
                                                    variant="secondary"
                                                    className={`text-xs ${
                                                        !isMeetingStarted
                                                            ? "bg-slate-800 text-slate-400"
                                                            : student.isPresent
                                                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                            : "bg-red-500/10 text-red-400 border-red-500/20"
                                                    }`}
                                                >
                                                    {!isMeetingStarted ? "Pending Meeting" : student.isPresent ? "Present" : "Absent"}
                                                </Badge>
                                            </div>
                                            <Input
                                                value={student.remarks}
                                                disabled={!isMeetingStarted}
                                                onChange={e =>
                                                    handleRemarksChange(student.studentId, e.target.value)
                                                }
                                                placeholder={
                                                    isMeetingStarted
                                                        ? "Remarks or feedback for this student (optional)..."
                                                        : "Remarks available during/after meeting"
                                                }
                                                className="h-8 text-xs bg-slate-950/50 border-slate-700 text-slate-200 placeholder:text-slate-500 disabled:opacity-50"
                                            />
                                        </div>
                                    ))}
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSavingAttendance || !isMeetingStarted}
                                    className={`w-full mt-4 font-medium ${
                                        !isMeetingStarted
                                            ? "bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700"
                                            : "bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg shadow-purple-500/20 cursor-pointer"
                                    }`}
                                >
                                    {isSavingAttendance ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving Attendance...
                                        </>
                                    ) : !isMeetingStarted ? (
                                        <>
                                            <Lock className="mr-2 h-4 w-4" /> Attendance Locked (Upcoming Meeting)
                                        </>
                                    ) : (
                                        <>
                                            <Save className="mr-2 h-4 w-4" /> Save Attendance
                                        </>
                                    )}
                                </Button>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
