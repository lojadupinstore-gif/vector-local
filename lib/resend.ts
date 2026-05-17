import { Resend } from "resend"

let _resend: Resend | null = null
export function getResend() {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY)
  return _resend
}

const FROM = "VectorFy <noreply@vectorfy.app>"

export async function sendWelcomeEmail(to: string, name: string) {
  return getResend().emails.send({
    from: FROM,
    to,
    subject: "Bem-vindo ao VectorFy — seu crédito grátis está esperando",
    html: `<p>Olá, ${name}!</p><p>Você ganhou 1 crédito grátis para testar o VectorFy. Envie sua primeira imagem e veja a mágica acontecer.</p>`,
  })
}

export async function sendLowCreditsEmail(to: string, credits: number) {
  return getResend().emails.send({
    from: FROM,
    to,
    subject: "Seus créditos estão acabando",
    html: `<p>Você tem apenas ${credits} crédito(s) restante(s). Recarregue agora para continuar vetorizando.</p>`,
  })
}

export async function sendJobDoneEmail(to: string, jobId: string) {
  return getResend().emails.send({
    from: FROM,
    to,
    subject: "Seu vetor está pronto para download",
    html: `<p>Seu arquivo foi vetorizado com sucesso! <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Acesse o dashboard</a> para baixar.</p>`,
  })
}

export async function sendJobFailedEmail(to: string) {
  return getResend().emails.send({
    from: FROM,
    to,
    subject: "Algo deu errado — seus créditos foram devolvidos",
    html: `<p>Ocorreu um erro durante a vetorização. Seus créditos foram devolvidos automaticamente. Tente novamente.</p>`,
  })
}

export async function sendMonthlyRenewalEmail(to: string, credits: number) {
  return getResend().emails.send({
    from: FROM,
    to,
    subject: `Seus ${credits} créditos foram renovados`,
    html: `<p>Seus ${credits} créditos mensais foram adicionados à sua conta. Boas vetorizações!</p>`,
  })
}
