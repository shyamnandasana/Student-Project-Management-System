"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Lock, Mail, User, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export default function LoginPage() {
    const [role, setRole] = useState<"admin" | "faculty" | "student">("student")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#f0f4ff] text-slate-900 relative overflow-hidden font-sans selection:bg-blue-200 selection:text-blue-900 px-4">
            {/* Dynamic Atmospheric Background */}
            <div className="fixed inset-0 bg-gradient-to-tr from-blue-100/60 via-indigo-50/50 to-cyan-100/40 pointer-events-none" />
            
            {/* Soft Floating Orbs */}
            <div className="absolute top-[-5%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-5%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/30 blur-[120px] pointer-events-none" />

            <div className="z-10 w-full max-w-md py-4 animate-fade-in">
                <div className="flex flex-col items-center justify-center mb-6 space-y-3">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-xl shadow-indigo-200 transition-transform hover:scale-110 duration-500">
                        <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-3xl font-black tracking-tight text-indigo-950">
                            SPMS <span className="text-blue-600">Portal</span>
                        </h1>
                        <p className="text-indigo-600/70 mt-1 font-bold tracking-widest uppercase text-[9px]">Academic Management System</p>
                    </div>
                </div>

                <Card className="bg-white/95 backdrop-blur-2xl border-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.1)] relative overflow-hidden rounded-[2.5rem]">
                    <CardContent className="pt-8 pb-8 px-6 relative z-10">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-1">
                                Welcome Back
                            </h2>
                            <p className="text-slate-500 text-xs font-medium">
                                Secure access for students and faculty
                            </p>
                        </div>

                        {/* Role Switcher - Compact Style */}
                        <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-slate-100/50 rounded-2xl mb-6 border border-slate-200/30">
                            {(["admin", "faculty", "student"] as const).map((r) => (
                                <button
                                    suppressHydrationWarning
                                    key={r}
                                    onClick={() => setRole(r)}
                                    className={cn(
                                        "text-[11px] font-bold py-2 rounded-xl capitalize transition-all duration-300",
                                        role === r
                                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                                            : "text-slate-500 hover:text-indigo-600 hover:bg-white"
                                    )}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>

                        <form className="space-y-4" onSubmit={async (e) => {
                            e.preventDefault();
                            setError("");
                            setLoading(true);

                            try {
                                const res = await fetch('/api/login', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ email, password, role })
                                });

                                const data = await res.json();

                                if (res.ok) {
                                    window.location.href = `/dashboard/${data.role}`;
                                } else {
                                    setError(data.error || "Credentials invalid. Check details.");
                                }
                            } catch (err) {
                                setError("Network error. Try again.");
                            } finally {
                                setLoading(false);
                            }
                        }}>
                            {error && (
                                <div className="text-red-600 text-[11px] font-bold bg-red-50 border border-red-100 p-2.5 rounded-xl text-center">
                                    {error}
                                </div>
                            )}
                            
                            <div className="space-y-1.5 group">
                                <label className="text-[9px] font-black text-slate-400 ml-2 uppercase tracking-[0.2em]">
                                    Institutional Email
                                </label>
                                <div className="relative group-focus-within:translate-y-[-1px] transition-transform">
                                    <Mail className="absolute left-4 top-3 h-4 w-4 text-slate-300 group-focus-within:text-indigo-600" />
                                    <Input
                                        required
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        suppressHydrationWarning
                                        placeholder="portal@university.edu"
                                        className="pl-11 h-11 bg-slate-50 border-slate-200 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 text-slate-900 placeholder:text-slate-300 rounded-xl transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5 group">
                                <div className="flex justify-between items-center ml-2">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                        Password
                                    </label>
                                    <Link
                                        href="#"
                                        className="text-[9px] font-black text-indigo-600 hover:text-blue-700 transition-colors uppercase"
                                    >
                                        Recover?
                                    </Link>
                                </div>
                                <div className="relative group-focus-within:translate-y-[-1px] transition-transform">
                                    <Lock className="absolute left-4 top-3 h-4 w-4 text-slate-300 group-focus-within:text-indigo-600" />
                                    <Input
                                        required
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        suppressHydrationWarning
                                        placeholder="••••••••••••"
                                        className="pl-11 pr-11 h-11 bg-slate-50 border-slate-200 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 text-slate-900 placeholder:text-slate-300 rounded-xl transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-3 text-slate-300 hover:text-indigo-600 transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                suppressHydrationWarning
                                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white mt-4 h-11 rounded-xl shadow-lg shadow-indigo-100 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 font-black text-xs uppercase tracking-wider"
                            >
                                {loading ? (
                                    <>
                                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Authenticating...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Access Portal</span>
                                        <ArrowRight className="h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="mt-6 text-center text-[9px] font-black text-indigo-900/40 uppercase tracking-[0.2em]">
                    © 2024 SPMS Framework • V2.0.4
                </div>
            </div>
        </div>
    )
}
