/**
 * Roda uma vez quando o servidor do Next sobe. Liga a repescagem da fila de e-mails
 * (acesso liberado e links de senha que falharam por instabilidade do provedor).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { iniciarReenvioDeEmails } = await import("./plataforma/integracoes");
  iniciarReenvioDeEmails();
}
