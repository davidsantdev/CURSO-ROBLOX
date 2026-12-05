// Cria (ou promove) um administrador e mostra o link de convite.
// Uso, dentro da pasta site:  node scripts/criar-admin.ts <email> "<nome>"
//                       ou:  npm run criar-admin -- <email> "<nome>"
import { liberarAcesso, VALIDADE_CONVITE_DIAS } from "../src/plataforma/acesso.ts";
import { caminhoDoBanco, fecharBanco } from "../src/plataforma/banco.ts";

// Lê os mesmos arquivos .env que o Next, para o link sair com o endereço certo
// (URL_DO_SITE). O que já estiver no ambiente tem prioridade.
for (const arquivo of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(arquivo);
  } catch {
    // O arquivo não existe: tudo bem.
  }
}

const [email, nome] = process.argv.slice(2);
if (!email || !nome) {
  console.error('Uso: node scripts/criar-admin.ts <email> "<nome>"');
  process.exit(1);
}

try {
  const { link, novo } = liberarAcesso({ email, nome, papel: "admin" });
  console.log(novo ? "Admin criado." : "Esse e-mail já tinha cadastro: agora é admin e ganhou um link novo.");
  console.log(`Banco: ${caminhoDoBanco()}`);
  console.log(`Link de convite (vale por ${VALIDADE_CONVITE_DIAS} dias e funciona uma vez):`);
  console.log(link);
} catch (erro) {
  console.error(erro instanceof Error ? erro.message : erro);
  process.exitCode = 1;
} finally {
  fecharBanco();
}
