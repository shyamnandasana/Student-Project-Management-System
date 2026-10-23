"use client"

import { useState } from "react"
import Link from "next/link"
import {
    BookOpen,
    Users,
    ShieldCheck,
    Award,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    Layers,
    FileText,
    CalendarCheck,
    BarChart3,
    Lock,
    Cpu,
    GraduationCap,
    ChevronRight,
    UserCheck,
    Briefcase,
    Workflow,
    Clock,
    FolderGit2,
    CheckCheck,
    Laptop,
    Database,
    Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
    const [activeRoleTab, setActiveRoleTab] = useState<"student" | "faculty" | "admin">("student")

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
            {/* Ambient Background Lights */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] left-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px]" />
                <div className="absolute top-[30%] right-[-5%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
                    {/* Brand Logo */}
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-1 ring-white/20">
                            <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
                                    SPMS
                                </span>
                                <Badge variant="outline" className="text-[10px] px-2 py-0 border-cyan-500/40 text-cyan-400 bg-cyan-950/30 uppercase tracking-wider font-semibold">
                                    Academic Hub
                                </Badge>
                            </div>
                            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                                Student Project Management System
                            </p>
                        </div>
                    </div>

                    {/* Nav Links */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <a href="#features" className="hover:text-cyan-400 transition-colors">Core Modules</a>
                        <a href="#roles" className="hover:text-cyan-400 transition-colors">Role Portals</a>
                        <a href="#workflow" className="hover:text-cyan-400 transition-colors">Project Lifecycle</a>
                        <a href="#architecture" className="hover:text-cyan-400 transition-colors">Architecture</a>
                    </nav>

                    {/* Corner Login Action Button */}
                    <div className="flex items-center gap-3">
                        <Link href="/login">
                            <Button 
                                className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:via-blue-500 hover:to-indigo-500 text-white font-semibold shadow-lg shadow-cyan-500/25 border border-cyan-400/20 px-4 sm:px-6 h-10 sm:h-11 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 text-xs sm:text-sm"
                            >
                                <Lock className="h-4 w-4" />
                                <span>Login Portal</span>
                                <ArrowRight className="h-4 w-4 ml-0.5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 relative z-10">
                {/* Hero Section */}
                <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto">
                            {/* Status Pill */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-semibold mb-6 backdrop-blur-md shadow-sm">
                                <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                                <span>Complete End-to-End Academic Project Lifecycle</span>
                            </div>

                            {/* Headline */}
                            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                                Centralized Academic Project Supervision &{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                                    Evaluation Portal
                                </span>
                            </h1>

                            {/* Subtitle */}
                            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
                                A comprehensive platform designed for academic institutions to streamline student team formation, project proposals, milestone tracking, automated faculty guide allocations, review meetings, and rubric-based evaluations.
                            </p>

                            {/* Action CTA Buttons */}
                            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link href="/login" className="w-full sm:w-auto">
                                    <Button size="lg" className="w-full sm:w-auto h-12 px-8 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 text-base transition-all hover:scale-105">
                                        <span>Access Login Portal</span>
                                        <ArrowRight className="h-5 w-5" />
                                    </Button>
                                </Link>
                                <a href="#features" className="w-full sm:w-auto">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 rounded-xl border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 hover:text-white font-medium flex items-center justify-center gap-2 text-base backdrop-blur-sm">
                                        <span>Explore System Modules</span>
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </a>
                            </div>

                            {/* Quick Stats Grid */}
                            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-left">
                                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                                            <GraduationCap className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-lg sm:text-xl font-black text-white">Students</div>
                                            <div className="text-xs text-slate-400">Team Formations</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                                            <Briefcase className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-lg sm:text-xl font-black text-white">Faculty</div>
                                            <div className="text-xs text-slate-400">Project Mentors</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                                            <Award className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-lg sm:text-xl font-black text-white">Evaluation</div>
                                            <div className="text-xs text-slate-400">Rubric & Viva Voce</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                                            <ShieldCheck className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-lg sm:text-xl font-black text-white">Security</div>
                                            <div className="text-xs text-slate-400">Role-Based JWT</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Modules & Features Grid */}
                <section id="features" className="py-20 bg-slate-900/30 border-y border-slate-800/60 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-950/20 px-3 py-1 mb-3">
                                Architecture & Features
                            </Badge>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                                Comprehensive Project Management Suite
                            </h2>
                            <p className="mt-4 text-slate-400 text-sm sm:text-base">
                                Built specifically for universities, polytechnics, and engineering departments to manage minor, major, IDP, and UDP projects.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                            {/* Feature 1 */}
                            <Card className="bg-slate-900/70 border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group">
                                <CardHeader className="pb-3">
                                    <div className="h-12 w-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <Users className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-white">
                                        Team Formation & Proposal
                                    </CardTitle>
                                    <CardDescription className="text-slate-400 text-xs">
                                        Collaborative student workspaces
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-sm text-slate-300 leading-relaxed space-y-2">
                                    <p>Students can formulate project teams, invite peers, submit proposals, project abstracts, and track approval status from department review committees.</p>
                                    <ul className="text-xs text-slate-400 space-y-1 pt-2">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" /> Multi-student group invites
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" /> Topic & domain submission
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Feature 2 */}
                            <Card className="bg-slate-900/70 border-slate-800/80 hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group">
                                <CardHeader className="pb-3">
                                    <div className="h-12 w-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <Cpu className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-white">
                                        Smart Faculty Allocation
                                    </CardTitle>
                                    <CardDescription className="text-slate-400 text-xs">
                                        Automated & domain-based matching
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-sm text-slate-300 leading-relaxed space-y-2">
                                    <p>Department coordinators can allocate faculty guides automatically based on faculty expertise and workload quota, or manually override allocations.</p>
                                    <ul className="text-xs text-slate-400 space-y-1 pt-2">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" /> Load-balancing algorithms
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" /> Expertise domain matching
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Feature 3 */}
                            <Card className="bg-slate-900/70 border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group">
                                <CardHeader className="pb-3">
                                    <div className="h-12 w-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <Layers className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-white">
                                        Milestone & Task Tracking
                                    </CardTitle>
                                    <CardDescription className="text-slate-400 text-xs">
                                        Phase-wise deadline management
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-sm text-slate-300 leading-relaxed space-y-2">
                                    <p>Break projects into phased milestones (SRS, Design, Implementation, Testing) with granular student task assignments and completion verification.</p>
                                    <ul className="text-xs text-slate-400 space-y-1 pt-2">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" /> Progress percentage tracking
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" /> Task board & deadline alerts
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Feature 4 */}
                            <Card className="bg-slate-900/70 border-slate-800/80 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group">
                                <CardHeader className="pb-3">
                                    <div className="h-12 w-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <CalendarCheck className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-white">
                                        Review Meetings & Attendance
                                    </CardTitle>
                                    <CardDescription className="text-slate-400 text-xs">
                                        Digital minutes of meeting (MoM)
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-sm text-slate-300 leading-relaxed space-y-2">
                                    <p>Guides schedule weekly/bi-weekly review meetings, record minutes of meeting, and track digital student attendance directly into the project log.</p>
                                    <ul className="text-xs text-slate-400 space-y-1 pt-2">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Digital attendance logs
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Meeting notes and action items
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Feature 5 */}
                            <Card className="bg-slate-900/70 border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group">
                                <CardHeader className="pb-3">
                                    <div className="h-12 w-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <Award className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-white">
                                        Rubrics & Grading System
                                    </CardTitle>
                                    <CardDescription className="text-slate-400 text-xs">
                                        Viva Voce & milestone evaluations
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-sm text-slate-300 leading-relaxed space-y-2">
                                    <p>Comprehensive evaluation metrics for internal guides and external examiners to assess individual student contributions, report quality, and viva defense.</p>
                                    <ul className="text-xs text-slate-400 space-y-1 pt-2">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" /> Individual student scoring
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" /> Exportable grade sheets (CSV/Excel)
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Feature 6 */}
                            <Card className="bg-slate-900/70 border-slate-800/80 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group">
                                <CardHeader className="pb-3">
                                    <div className="h-12 w-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <BarChart3 className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-white">
                                        Department Analytics
                                    </CardTitle>
                                    <CardDescription className="text-slate-400 text-xs">
                                        Real-time institutional KPI overview
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-sm text-slate-300 leading-relaxed space-y-2">
                                    <p>Track academic year project completion rates, guide workload metrics, overdue milestones, and audit trails across departments.</p>
                                    <ul className="text-xs text-slate-400 space-y-1 pt-2">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-purple-400" /> Live project statistics
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-purple-400" /> Tamper-evident activity logs
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Role-Specific Portal Walkthrough */}
                <section id="roles" className="py-20 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 bg-indigo-950/20 px-3 py-1 mb-3">
                                Tailored Experiences
                            </Badge>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                                Purpose-Built Role Portals
                            </h2>
                            <p className="mt-4 text-slate-400 text-sm sm:text-base">
                                Each stakeholder gets a dedicated workspace tailored to their exact academic workflows.
                            </p>
                        </div>

                        {/* Role Selector Tabs */}
                        <div className="flex justify-center mb-8">
                            <div className="p-1.5 bg-slate-900 border border-slate-800 rounded-2xl flex gap-2">
                                <button
                                    onClick={() => setActiveRoleTab("student")}
                                    className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                                        activeRoleTab === "student"
                                            ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                                            : "text-slate-400 hover:text-white"
                                    }`}
                                >
                                    <GraduationCap className="h-4 w-4" />
                                    <span>Student Portal</span>
                                </button>

                                <button
                                    onClick={() => setActiveRoleTab("faculty")}
                                    className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                                        activeRoleTab === "faculty"
                                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                                            : "text-slate-400 hover:text-white"
                                    }`}
                                >
                                    <Briefcase className="h-4 w-4" />
                                    <span>Faculty / Guide Portal</span>
                                </button>

                                <button
                                    onClick={() => setActiveRoleTab("admin")}
                                    className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                                        activeRoleTab === "admin"
                                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                            : "text-slate-400 hover:text-white"
                                    }`}
                                >
                                    <ShieldCheck className="h-4 w-4" />
                                    <span>Coordinator / Admin</span>
                                </button>
                            </div>
                        </div>

                        {/* Role Detail Cards */}
                        <div className="max-w-4xl mx-auto">
                            {activeRoleTab === "student" && (
                                <Card className="bg-slate-900/80 border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
                                    <div className="flex flex-col md:flex-row gap-8 items-start">
                                        <div className="space-y-4 flex-1">
                                            <div className="inline-flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider">
                                                <GraduationCap className="h-4 w-4" />
                                                <span>Undergraduate & Postgraduate Students</span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-white">Student Workspace Capabilities</h3>
                                            <p className="text-slate-300 text-sm leading-relaxed">
                                                Students enjoy a streamlined hub to form project groups, submit project synopses, track mentor feedback, manage milestone deadlines, and upload documentation.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                                                    <span>Group Invites & Member Acceptance</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                                                    <span>Proposal Submission & Topic Approval</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                                                    <span>Task Board & Milestone Delivery</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                                                    <span>Review Meeting Log & Grade Viewing</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-64 flex flex-col justify-center gap-3 p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20">
                                            <span className="text-xs font-semibold text-cyan-400">Direct Student Access</span>
                                            <p className="text-[11px] text-slate-400">Log in with institutional enrollment credentials to access your active projects.</p>
                                            <Link href="/login" className="w-full">
                                                <Button className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs h-9 rounded-lg">
                                                    Student Login
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            )}

                            {activeRoleTab === "faculty" && (
                                <Card className="bg-slate-900/80 border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
                                    <div className="flex flex-col md:flex-row gap-8 items-start">
                                        <div className="space-y-4 flex-1">
                                            <div className="inline-flex items-center gap-2 text-indigo-400 font-semibold text-xs uppercase tracking-wider">
                                                <Briefcase className="h-4 w-4" />
                                                <span>Faculty Guides & Project Mentors</span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-white">Faculty Guide Workspace</h3>
                                            <p className="text-slate-300 text-sm leading-relaxed">
                                                Guides can review incoming project proposals, schedule recurring evaluation meetings, monitor student progress, review milestone documents, and score performance.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                                                    <span>Proposal Approvals & Revision Requests</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                                                    <span>Review Meeting Scheduling & Attendance</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                                                    <span>Deliverable Assessment & Feedback</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                                                    <span>Rubric-Based Viva Voce Grading</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-64 flex flex-col justify-center gap-3 p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/20">
                                            <span className="text-xs font-semibold text-indigo-400">Direct Faculty Access</span>
                                            <p className="text-[11px] text-slate-400">Sign in with faculty credentials to review assigned projects and conduct evaluations.</p>
                                            <Link href="/login" className="w-full">
                                                <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs h-9 rounded-lg">
                                                    Faculty Login
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            )}

                            {activeRoleTab === "admin" && (
                                <Card className="bg-slate-900/80 border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
                                    <div className="flex flex-col md:flex-row gap-8 items-start">
                                        <div className="space-y-4 flex-1">
                                            <div className="inline-flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-wider">
                                                <ShieldCheck className="h-4 w-4" />
                                                <span>Department Coordinators & System Administrators</span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-white">Institutional Administration</h3>
                                            <p className="text-slate-300 text-sm leading-relaxed">
                                                Admins have full oversight over departments, academic batches, automated guide allocation algorithms, project archives, and university accreditation reporting.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                                    <span>Master Data (Batches, Departments, Types)</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                                    <span>Automated Guide Allocation Engine</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                                    <span>Department Analytics & Exportable Reports</span>
                                                </div>
                                                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2.5">
                                                    <CheckCheck className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                                    <span>System Audit Logs & User Management</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-64 flex flex-col justify-center gap-3 p-4 rounded-2xl bg-blue-950/20 border border-blue-500/20">
                                            <span className="text-xs font-semibold text-blue-400">Direct Admin Access</span>
                                            <p className="text-[11px] text-slate-400">Sign in with administrative privileges to manage configurations and allocations.</p>
                                            <Link href="/login" className="w-full">
                                                <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs h-9 rounded-lg">
                                                    Admin Login
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            )}
                        </div>
                    </div>
                </section>

                {/* Project Lifecycle Workflow Section */}
                <section id="workflow" className="py-20 bg-slate-900/30 border-y border-slate-800/60 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-950/20 px-3 py-1 mb-3">
                                Standard Operating Procedure
                            </Badge>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                                End-to-End Project Execution Pipeline
                            </h2>
                            <p className="mt-4 text-slate-400 text-sm sm:text-base">
                                How academic projects progress seamlessly from inception to graduation review.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 relative">
                            {/* Step 1 */}
                            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-black text-cyan-400 mb-2">STAGE 01</div>
                                    <h4 className="font-bold text-white text-base mb-2">Team & Idea Proposal</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Students assemble their group, draft project synopsis, and submit to the department committee.
                                    </p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-cyan-400 font-medium">
                                    <Users className="h-3.5 w-3.5" />
                                    <span>Student Action</span>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-black text-indigo-400 mb-2">STAGE 02</div>
                                    <h4 className="font-bold text-white text-base mb-2">Guide Allocation</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Coordinators match faculty guides based on specialization and balanced workload distribution.
                                    </p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-indigo-400 font-medium">
                                    <Cpu className="h-3.5 w-3.5" />
                                    <span>Coordinator Action</span>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-black text-blue-400 mb-2">STAGE 03</div>
                                    <h4 className="font-bold text-white text-base mb-2">Milestone Development</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Iterative development phases (SRS, UI/UX, Backend, Testing) tracked via progress checkpoints.
                                    </p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-blue-400 font-medium">
                                    <Workflow className="h-3.5 w-3.5" />
                                    <span>Student & Mentor</span>
                                </div>
                            </div>

                            {/* Step 4 */}
                            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-black text-emerald-400 mb-2">STAGE 04</div>
                                    <h4 className="font-bold text-white text-base mb-2">Reviews & Viva Voce</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Faculty conduct scheduled review meetings, log digital attendance, and record phase evaluations.
                                    </p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                                    <CalendarCheck className="h-3.5 w-3.5" />
                                    <span>Faculty Action</span>
                                </div>
                            </div>

                            {/* Step 5 */}
                            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-black text-amber-400 mb-2">STAGE 05</div>
                                    <h4 className="font-bold text-white text-base mb-2">Final Evaluation</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Final thesis submission, score tabulation, and long-term project archiving in institutional repository.
                                    </p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-amber-400 font-medium">
                                    <Award className="h-3.5 w-3.5" />
                                    <span>Admin & Board</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Technical Architecture & Stack Info */}
                <section id="architecture" className="py-20 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <Badge variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-950/20 px-3 py-1 mb-3">
                                Built for Performance & Reliability
                            </Badge>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                                High-Performance Full-Stack Technology
                            </h2>
                            <p className="mt-4 text-slate-400 text-sm sm:text-base">
                                Engineered with industry-standard frameworks ensuring security, high responsiveness, and zero data loss.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
                                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit mb-4">
                                    <Laptop className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-white text-lg mb-2">Next.js 15+ App Router</h3>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Server-Side Rendering (SSR) and Server Actions for snappy user experiences, instantaneous mutations, and optimal SEO.
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
                                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit mb-4">
                                    <Database className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-white text-lg mb-2">PostgreSQL & Prisma ORM</h3>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Fully typed relational schema with referential integrity, automated migrations, and high-concurrency query optimization.
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
                                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit mb-4">
                                    <Lock className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-white text-lg mb-2">Edge JWT & Bcrypt</h3>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Cryptographically secure HttpOnly cookie tokens with sub-millisecond edge middleware validation and salted password hashing.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bottom Call To Action Banner */}
                <section className="py-16 relative">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-indigo-950/60 to-slate-900 border border-cyan-500/30 text-center relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                                <BookOpen className="h-48 w-48 text-cyan-400" />
                            </div>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight relative z-10">
                                Ready to Access the Academic Portal?
                            </h2>
                            <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-xl mx-auto relative z-10">
                                Select your role (Student, Faculty, or Admin) and log in to manage your project milestones, reviews, and allocations.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                                <Link href="/login" className="w-full sm:w-auto">
                                    <Button size="lg" className="w-full sm:w-auto h-12 px-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2">
                                        <span>Proceed to Login</span>
                                        <ArrowRight className="h-5 w-5" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 py-10 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3">
                        <div className="h-7 w-7 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                            S
                        </div>
                        <span>
                            © {new Date().getFullYear()} Student Project Management System (SPMS). All rights reserved.
                        </span>
                    </div>

                    <div className="flex items-center gap-6 text-slate-400">
                        <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
                        <a href="#roles" className="hover:text-cyan-400 transition-colors">Roles</a>
                        <a href="#workflow" className="hover:text-cyan-400 transition-colors">Workflow</a>
                        <Link href="/login" className="text-cyan-400 hover:underline font-semibold">
                            Portal Login
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
