import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { DashboardLayout } from "@/components/dashboard/DashboardLayout"
import { CreditosContent } from "@/components/dashboard/CreditosContent"

export default async function CreditosPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      purchases: { orderBy: { createdAt: "desc" }, take: 20 },
      subscription: true,
    },
  })

  if (!user) redirect("/login")

  return (
    <DashboardLayout credits={user.credits} userName={user.name ?? user.email}>
      <CreditosContent user={user} purchases={user.purchases} subscription={user.subscription} />
    </DashboardLayout>
  )
}
