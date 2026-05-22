import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import { sendWelcomeEmail } from "@/lib/resend"
import { SIGNUP_FREE_CREDITS } from "@/lib/credits"

const MOCK_SESSION = {
  user: {
    id: "local-test-user",
    email: "dev@local.dev",
    name: "Dev Local",
    image: null as string | null,
  },
  expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
}

const nextAuth = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "placeholder-local",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "placeholder-local",
    }),
  ],
  callbacks: {
    session({ session, user }) {
      session.user.id = user.id
      return session
    },
  },
  events: {
    async createUser({ user }) {
      await prisma.user.update({
        where: { id: user.id },
        data: { credits: SIGNUP_FREE_CREDITS },
      })
      if (user.email && user.name) {
        await sendWelcomeEmail(user.email, user.name).catch(console.error)
      }
    },
  },
  pages: { signIn: "/login" },
})

export const handlers = nextAuth.handlers
export const signIn = nextAuth.signIn
export const signOut = nextAuth.signOut

export async function auth() {
  if (process.env.SKIP_AUTH === "true") {
    return MOCK_SESSION
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (nextAuth.auth as any)()
}
