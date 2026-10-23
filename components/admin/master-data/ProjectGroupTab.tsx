"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Edit2, Trash2, Filter } from "lucide-react"
import { toast } from "sonner"

export function ProjectGroupTab() {
    const [data, setData] = useState<any[]>([])
    const [students, setStudents] = useState<any[]>([])
    const [modalDeptFilter, setModalDeptFilter] = useState<string>("ALL")

    useEffect(() => {
        fetchData()
    }, [])

    const [showModal, setShowModal] = useState(false)
    const [formData, setFormData] = useState<any>({ members: [] })

    const handleEdit = (group: any) => {
        // If group has memberIds from API, use them; otherwise fallback to matching student.groupId
        const currentMemberIds = group.memberIds && group.memberIds.length > 0
            ? group.memberIds
            : students.filter(s => s.groupId === group.id).map(s => s.id)

        setFormData({ name: group.name, id: group.id, members: currentMemberIds })
        setModalDeptFilter("ALL")
        setShowModal(true)
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure? This will unassign all members from this group.")) return;
        try {
            const res = await fetch(`/api/project-groups/${id}`, { method: 'DELETE' });
            if (res.ok) {
                toast.success("Project group deleted successfully");
                fetchData();
            } else {
                toast.error("Failed to delete project group");
            }
        } catch (error) {
            console.error(error);
            toast.error("An unexpected error occurred");
        }
    }

    const fetchData = () => {
        fetch('/api/project-groups').then(r => r.json()).then(setData).catch(() => toast.error("Failed to load groups"))
        fetch('/api/students').then(r => r.json()).then(setStudents).catch(() => toast.error("Failed to load students"))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const currentMembers = formData.members || []
        if (currentMembers.length > 4) {
            toast.error("A project group cannot have more than 4 members")
            return
        }

        // Validate department consistency before submit
        if (currentMembers.length > 0) {
            const selectedStudentObjects = students.filter(s => currentMembers.includes(s.id))
            const depts = Array.from(new Set(selectedStudentObjects.map(s => s.department).filter(Boolean)))
            if (depts.length > 1) {
                toast.error(`All group members must belong to the same department. Found: ${depts.join(", ")}`)
                return
            }
        }

        const url = formData.id ? `/api/project-groups/${formData.id}` : '/api/project-groups'
        const method = formData.id ? 'PUT' : 'POST'

        try {
            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                toast.success(formData.id ? "Project group updated" : "Project group created")
                setShowModal(false)
                fetchData()
            } else {
                const json = await res.json()
                toast.error(json.error || "Operation failed")
            }
        } catch (error) {
            console.error(error)
            toast.error("An unexpected error occurred")
        }
    }

    // Search & Filter State
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    const filteredData = data.filter(group =>
        group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (group.members || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (group.department || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Reset page on search
    useEffect(() => setCurrentPage(1), [searchTerm]);

    // Derived states for modal
    const selectedMembers: string[] = formData.members || []
    const selectedStudentObjects = students.filter(s => selectedMembers.includes(s.id))
    const lockedDepartment = selectedStudentObjects.length > 0 ? selectedStudentObjects[0].department : null

    // Get all unique departments from students
    const allDepartments = Array.from(new Set(students.map(s => s.department).filter(Boolean))).sort()

    // Filter modal students by department selector if chosen
    const modalDisplayStudents = students.filter(student => {
        if (modalDeptFilter === "ALL") return true
        return student.department === modalDeptFilter
    })

    const handleStudentToggle = (student: any, isChecked: boolean) => {
        if (isChecked) {
            if (selectedMembers.length >= 4) {
                toast.error("A project group can have a maximum of 4 members.")
                return
            }
            if (lockedDepartment && student.department !== lockedDepartment) {
                toast.error(`Cannot select student from ${student.department}. All members in this group must be from ${lockedDepartment}.`)
                return
            }
            setFormData({ ...formData, members: [...selectedMembers, student.id] })
        } else {
            setFormData({ ...formData, members: selectedMembers.filter((id: string) => id !== student.id) })
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-white font-medium">Project Groups</h3>
                    <Button
                        variant="outline"
                        className="border-slate-700 text-slate-300 hover:bg-slate-800"
                        onClick={() => {
                            setFormData({ members: [] });
                            setModalDeptFilter("ALL");
                            setShowModal(true);
                        }}
                    >
                        New Group
                    </Button>
                </div>
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Input
                            placeholder="Search groups by name, department, or members..."
                            className="bg-slate-900 border-slate-700 text-slate-300 pl-4"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedData.map(group => (
                    <div key={group.id} className="bg-slate-900 p-4 rounded border border-slate-800 relative group">
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-white" onClick={() => handleEdit(group)}>
                                <Edit2 className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-red-400" onClick={() => handleDelete(group.id)}>
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </div>
                        <div className="flex justify-between items-start mb-2 pr-12">
                            <h4 className="text-white font-semibold">{group.name}</h4>
                            <div className="flex gap-1.5 items-center">
                                {group.department && group.department !== "N/A" && (
                                    <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono">
                                        {group.department}
                                    </span>
                                )}
                                <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">{group.memberCount} Members</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 mb-4">{group.projectName}</p>
                        <div className="text-xs text-slate-400">
                            <strong>Members:</strong> {group.members || "None"}
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination Controls */}
            {filteredData.length > 0 && (
                <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                    <span className="text-xs text-slate-500">
                        Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredData.length)} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} entries
                    </span>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-8 border-slate-700 text-slate-300 hover:bg-slate-800"
                            onClick={() => setCurrentPage(c => Math.max(1, c - 1))}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-8 border-slate-700 text-slate-300 hover:bg-slate-800"
                            onClick={() => setCurrentPage(c => Math.min(totalPages, c + 1))}
                            disabled={currentPage === totalPages || totalPages === 0}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}

            {filteredData.length === 0 && (
                <div className="text-center py-8 text-slate-500">No project groups found.</div>
            )}

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-700 rounded-lg w-full max-w-lg p-6 shadow-xl">
                        <h3 className="text-lg font-bold text-white mb-4">{formData.id ? 'Edit' : 'Create'} Project Group</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-400 block mb-1">Group Name</label>
                                <Input
                                    placeholder="e.g. AI Research Group"
                                    className="bg-slate-800 border-slate-700 text-slate-200"
                                    value={formData.name || ''}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm text-slate-400 flex items-center gap-2">
                                        Assign Members
                                        <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                                            {selectedMembers.length} / 4
                                        </span>
                                    </label>
                                    {lockedDepartment && (
                                        <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded">
                                            Dept: <strong>{lockedDepartment}</strong> (Locked)
                                        </span>
                                    )}
                                </div>

                                <div className="flex gap-2 items-center">
                                    <span className="text-xs text-slate-400">Filter Dept:</span>
                                    <select
                                        className="bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded px-2 py-1 focus:outline-none"
                                        value={modalDeptFilter}
                                        onChange={(e) => setModalDeptFilter(e.target.value)}
                                    >
                                        <option value="ALL">All Departments ({students.length})</option>
                                        {allDepartments.map(dept => (
                                            <option key={dept} value={dept}>
                                                {dept} ({students.filter(s => s.department === dept).length})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="max-h-56 overflow-y-auto border border-slate-700 rounded p-2 space-y-1.5 bg-slate-950/40">
                                    {modalDisplayStudents.map(student => {
                                        const isSelected = selectedMembers.includes(student.id)
                                        const isDeptMismatch = lockedDepartment !== null && student.department !== lockedDepartment
                                        const isMaxReached = selectedMembers.length >= 4 && !isSelected
                                        const isDisabled = isDeptMismatch || isMaxReached

                                        const assignedGroup = student.groupId && student.groupId !== formData.id
                                            ? data.find((g: any) => g.id === student.groupId)
                                            : null;

                                        return (
                                            <div
                                                key={student.id}
                                                className={`flex items-center justify-between p-1.5 rounded transition-colors ${
                                                    isSelected ? 'bg-blue-950/40 border border-blue-800/50' : 'hover:bg-slate-800/60'
                                                } ${isDisabled ? 'opacity-40' : ''}`}
                                            >
                                                <div className="flex items-center gap-2 min-w-0">
                                                    <input
                                                        type="checkbox"
                                                        id={`student-${student.id}`}
                                                        checked={isSelected}
                                                        disabled={isDisabled}
                                                        onChange={(e) => handleStudentToggle(student, e.target.checked)}
                                                        className="rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500 cursor-pointer disabled:cursor-not-allowed"
                                                    />
                                                    <label
                                                        htmlFor={`student-${student.id}`}
                                                        className={`text-sm text-slate-300 flex flex-wrap items-center gap-1.5 cursor-pointer ${
                                                            isDisabled ? 'cursor-not-allowed' : ''
                                                        }`}
                                                    >
                                                        <span className="font-medium">{student.name}</span>
                                                        <span className="text-xs text-slate-400">({student.idNumber})</span>
                                                        {assignedGroup && (
                                                            <span className="text-xs text-amber-500 italic">
                                                                (In: {assignedGroup.name})
                                                            </span>
                                                        )}
                                                    </label>
                                                </div>

                                                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                                    <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded font-mono">
                                                        {student.department}
                                                    </span>
                                                    {isDeptMismatch && (
                                                        <span className="text-[10px] text-red-400 font-medium">Diff Dept</span>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                    {modalDisplayStudents.length === 0 && (
                                        <p className="text-xs text-slate-500 text-center py-4">No students found matching filter.</p>
                                    )}
                                </div>
                                <p className="text-[11px] text-slate-500">
                                    * A group can have up to 4 students. All members must belong to the same department.
                                </p>
                            </div>

                            <div className="flex justify-end gap-2 mt-4 pt-2 border-t border-slate-800">
                                <Button type="button" variant="ghost" className="text-slate-400 hover:text-white" onClick={() => setShowModal(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white">
                                    {formData.id ? 'Update' : 'Create'} Group
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
