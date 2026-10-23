import { Sidebar } from "@/components/dashboard/sidebar"
import { cookies } from "next/headers"
import { verifyJWT } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { BackgroundElements } from "@/components/dashboard/background-elements"
import { redirect } from "next/navigation"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value

    if (!token) {
        redirect("/login")
    }

    const payload = await verifyJWT(token)
    if (!payload?.sub) {
        redirect("/login")
    }

    const user = await prisma.user.findUnique({
        where: { id: payload.sub as string },
        select: {
            id: true,
            fullName: true,
            email: true,
            role: true
        }
    })

    if (!user) {
        redirect("/login")
    }

    return (
        <div className="flex min-h-screen bg-background text-foreground relative overflow-hidden">
            <BackgroundElements />
            <Sidebar user={user} />
            <div className="flex flex-1 flex-col relative z-10">
                {children}
            </div>
        </div>
    )
}
