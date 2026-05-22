export async function sendWelcomeEmail(to: string, name: string) {
  console.log(`[email mock] welcome → ${to} (${name})`)
}

export async function sendLowCreditsEmail(to: string, credits: number) {
  console.log(`[email mock] low-credits → ${to} (${credits} restantes)`)
}

export async function sendJobDoneEmail(to: string, jobId: string) {
  console.log(`[email mock] job-done → ${to} (job: ${jobId})`)
}

export async function sendJobFailedEmail(to: string) {
  console.log(`[email mock] job-failed → ${to}`)
}

export async function sendMonthlyRenewalEmail(to: string, credits: number) {
  console.log(`[email mock] renewal → ${to} (${credits} créditos)`)
}
