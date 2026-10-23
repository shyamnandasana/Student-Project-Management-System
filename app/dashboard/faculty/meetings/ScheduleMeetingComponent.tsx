"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { FormWithToast } from "@/components/ui/form-with-toast"
import { createMeeting } from "@/app/actions/faculty"

interface ScheduleMeetingComponentProps {
    projects: { id: string; title: string }[]
}

export function ScheduleMeetingComponent({ projects }: ScheduleMeetingComponentProps) {
    const [open, setOpen] = useState(false)

    // Calculate minimum datetime string for HTML5 input (format: YYYY-MM-DDTHH:mm)
    const now = new Date()
    const tzOffset = now.getTimezoneOffset() * 60000
    const localISOTime = new Date(now.getTime() - tzOffset).toISOString().slice(0, 16)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25 cursor-pointer">
                    <Plus className="mr-2 h-4 w-4" /> Schedule Meeting
                </Button>
            </DialogTrigger>
            <DialogContent className="glass-modern border-cyan-500/20">
                <DialogHeader>
                    <DialogTitle>Schedule New Meeting</DialogTitle>
                    <DialogDescription>Set up an upcoming meeting with a project group.</DialogDescription>
                </DialogHeader>
                <FormWithToast
                    action={async (formData) => {
                        const projectId = formData.get("projectId") as string
                        const title = formData.get("title") as string
                        const dateStr = formData.get("date") as string
                        const selectedDate = new Date(dateStr)

                        if (!dateStr || isNaN(selectedDate.getTime())) {
                            return { success: false, error: "Please provide a valid date and time." }
                        }

                        if (selectedDate < new Date()) {
                            return { success: false, error: "Meeting cannot be scheduled in the past." }
                        }

                        return await createMeeting(projectId, title, selectedDate)
                    }}
                    onSuccess={() => setOpen(false)}
                    successMessage="Meeting scheduled successfully"
                >
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="projectId">Project Group</Label>
                            <Select name="projectId" required>
                                <SelectTrigger className="bg-white/5 border-cyan-500/20 text-slate-100">
                                    <SelectValue placeholder="Select project" />
                                </SelectTrigger>
                                <SelectContent>
                                    {projects.map(p => (
                                        <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="title">Meeting Title</Label>
                            <Input id="title" name="title" placeholder="e.g., Sprint Review 1" required className="bg-white/5 border-cyan-500/20 text-slate-100" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="date">Date & Time</Label>
                            <Input
                                id="date"
                                name="date"
                                type="datetime-local"
                                min={localISOTime}
                                required
                                className="bg-white/5 border-cyan-500/20 text-slate-100 [color-scheme:dark]"
                            />
                            <p className="text-xs text-muted-foreground">Meetings can only be scheduled for present or future dates.</p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white cursor-pointer">Schedule</Button>
                    </DialogFooter>
                </FormWithToast>
            </DialogContent>
        </Dialog>
    )
}
