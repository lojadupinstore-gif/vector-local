import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { DashboardLayout } from "@/components/dashboard/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ConfiguracoesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) redirect("/login")

  return (
    <DashboardLayout credits={user.credits} userName={user.name ?? user.email}>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-zinc-100">Configurações</h1>
        <Card>
          <CardHeader>
            <CardTitle>Perfil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-zinc-400 text-sm">Nome</p>
              <p className="text-zinc-100">{user.name ?? "—"}</p>
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Email</p>
              <p className="text-zinc-100">{user.email}</p>
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Plano</p>
              <p className="text-zinc-100">{user.plan}</p>
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Membro desde</p>
              <p className="text-zinc-100">{new Date(user.createdAt).toLocaleDateString("pt-BR")}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
