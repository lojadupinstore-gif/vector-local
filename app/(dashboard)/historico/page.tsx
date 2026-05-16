import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { DashboardLayout } from "@/components/dashboard/DashboardLayout"
import { HistoricoContent } from "@/components/dashboard/HistoricoContent"

export default async function HistoricoPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) redirect("/login")

  const jobs = await prisma.job.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  })

  return (
    <DashboardLayout credits={user.credits} userName={user.name ?? user.email}>
      <HistoricoContent jobs={jobs} userPlan={user.plan} />
    </DashboardLayout>
  )
}
