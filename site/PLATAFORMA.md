# Plataforma do aluno (Kriazu)

A plataforma é a área do aluno depois da compra: ele entra com e-mail e senha, assiste às aulas, faz as tarefas e os quizzes, acompanha o progresso e pede ajuda. Você, como professor, libera o acesso e responde as dúvidas pelo painel de admin.

| Endereço | O que é |
|---|---|
| `/entrar` | Entrada do aluno (e-mail e senha) |
| `/convite/...` | Link que o aluno recebe para criar a senha |
| `/painel` | Início: progresso, dias seguidos, semana, calendário, próximos passos |
| `/painel/trilha` | O curso inteiro como um obby, módulo por módulo |
| `/painel/aulas/...` | A aula: vídeo, objetivos, pedido para a IA, tarefa, anotações |
| `/painel/quiz/...` | Quiz do fim de cada módulo |
| `/painel/tarefas`, `/painel/desempenho`, `/painel/conquistas` | Tarefas, números de estudo, XP, níveis e conquistas |
| `/painel/ajuda` | Pedidos de ajuda (o professor responde aqui) e perguntas frequentes |
| `/painel/perfil`, `/painel/certificado` | Dados do aluno, senha e o certificado (com 100% da trilha) |
| `/admin`, `/admin/vendas` e `/admin/ajuda` | Seu painel: alunos, vendas da Cakto e pedidos de ajuda |
| `/comprar` | Botão de inscrição: marca a compra neste navegador e segue para o checkout da Cakto |
| `/obrigado` | Depois do pagamento: mostra a situação da compra e deixa criar a senha na hora |

## Como rodar no seu computador

Dentro da pasta `site`:

```bash
npm run dev
```

Abra http://localhost:3000/entrar. Os dados ficam no arquivo `site/dados/plataforma.db` (ele é criado sozinho e não vai para o GitHub).

## Primeiro acesso: criar o seu admin

```bash
npm run criar-admin -- seu@email.com "Seu Nome"
```

O comando mostra um link. Abra, crie sua senha e pronto: no menu aparece **Admin**.

## Ver a plataforma com alunos de demonstração

```bash
npm run semear-demo
```

Cria alunos de mentira com histórico de estudo (só no seu computador; o comando se recusa a rodar em produção). Pode rodar de novo quando quiser: ele apaga e recria os alunos `@kriazu.local`.

| Quem | E-mail | Senha |
|---|---|---|
| Professor (admin) | admin@kriazu.local | kriazu-admin-123 |
| Lucas, 20% do curso | lucas@kriazu.local | kriazu-aluno-123 |
| Rafa, 75% do curso | rafa@kriazu.local | kriazu-aluno-123 |
| Bia, convite pendente | bia@kriazu.local | (o comando mostra o link) |

## Vender pela Cakto (acesso automático)

Com a Cakto ligada, quem compra recebe o acesso sozinho:

1. O botão “Quero me inscrever” leva para o checkout da Cakto (passando por `/comprar`).
2. Quando o pagamento é aprovado, a Cakto avisa o site (webhook). O site cria a conta do aluno e manda o link de acesso por e-mail.
3. A Cakto leva quem pagou para `/obrigado`, onde dá para criar a senha na hora, sem esperar o e-mail.
4. Reembolso ou chargeback retiram o acesso sozinhos. Parcela atrasada no Parcelamento Inteligente suspende, e o pagamento em dia devolve.

Tudo aparece em **Admin › Vendas**: cada venda, o acesso, o e-mail e os últimos avisos da Cakto. A própria página mostra o que falta configurar.

### Passo a passo para ligar

1. **Link do checkout.** Na Cakto, copie o link do checkout do produto (`https://pay.cakto.com.br/...`) e cole em `linkCheckout`, no começo de `src/conteudo.ts`.
2. **Endereço do site.** Na hospedagem, defina `URL_DO_SITE` (ex.: `https://kriazu.com`). Precisa ser **https**.
3. **Webhook.** Na Cakto, em **Integrações › Webhooks**, crie um webhook para o produto do curso:
   - URL: `https://SEU_SITE/api/cakto/webhook`
   - Eventos: `purchase_approved`, `refund`, `chargeback`, `pix_gerado`, `boleto_gerado`, `purchase_refused`, `pix_expirado`, `smart_installment_late`, `smart_installment_late_recovered`, `smart_installment_canceled` e `purchase_email_failed`.
   - A **chave secreta** do webhook (no painel você mesmo define o valor; pela API ela vem pronta) vai na variável `CAKTO_WEBHOOK_SECRET`, exatamente igual.
4. **E-mail.** Crie uma conta no [Resend](https://resend.com), verifique o domínio do site e defina `RESEND_API_KEY` e `EMAIL_REMETENTE` (ex.: `Kriazu <acesso@kriazu.com>`). Sem isso o acesso é liberado do mesmo jeito, mas o link precisa ser mandado à mão (Admin › Vendas › Gerar link).
5. **Página de obrigado.** Na Cakto, abra o produto › aba **Upsell/Downsell** › “Página de obrigado e upsell”, ligue a chave e cole `https://SEU_SITE/obrigado` no campo de pagamentos aprovados. Não precisa de liberação da Cakto: o site reconhece a compra pelo navegador.
6. **Entrega do produto.** Nas configurações do produto, em **Canais de entrega**, escolha **Área de membros externa** (não marque Cakto Members): quem entrega o acesso é o site.
7. **Teste.** Na Cakto, use **Enviar evento de teste** no webhook: em Admin › Vendas › Últimos avisos, ele aparece como *Ignorado* (o teste usa um produto de exemplo), o que prova que a ligação e o segredo estão certos. Depois faça uma compra de verdade de valor baixo e reembolse pelo painel da Cakto.

As variáveis estão explicadas em `.env.example`. Outras ofertas do mesmo curso (uma promoção, por exemplo) entram em `CAKTO_OFERTAS`.

### Como a página de obrigado reconhece quem pagou

`/comprar` guarda um segredo num cookie do navegador e manda para a Cakto só o *hash* dele (`?callback=`). A Cakto devolve esse hash no aviso de pagamento. Em `/obrigado`, o site calcula o hash do cookie e acha a compra. Quem só viu o link do checkout (um pixel de anúncio, por exemplo) não tem o cookie e não consegue abrir a conta de ninguém.

### Se algo der errado

- **Aviso “Recusado” no admin:** o segredo do webhook não bate. Confira `CAKTO_WEBHOOK_SECRET`.
- **Aviso com “Erro”:** o site respondeu erro e a Cakto **não reenvia sozinha**. Corrija e use “Reenviar evento” no histórico do webhook na Cakto.
- **E-mail falhou:** em Admin › Vendas, “Tentar e-mail de novo” ou “Gerar link” e mande pelo WhatsApp (o botão já abre a conversa com o número da compra).
- **Aluno perdeu o link ou esqueceu a senha:** ele mesmo pede um link novo em `/entrar` › “Esqueci minha senha ou não recebi o acesso”.

## Liberar o acesso à mão

Para quem comprou fora da Cakto (ou ganhou uma cortesia):

1. Entre como admin e abra **Admin**.
2. Em **Liberar acesso**, coloque o nome e o e-mail do aluno.
3. Copie a **mensagem pronta** (ela já leva o link) e mande pelo WhatsApp ou por e-mail.

O link vale por **7 dias** e funciona **uma vez**. Se o aluno perder o link ou esquecer a senha, ele pode pedir outro em `/entrar`, ou você clica em **Gerar novo link** na linha dele. **Revogar acesso** desconecta o aluno na hora; **Reativar** devolve o acesso com a mesma senha.

## Mudar o conteúdo das aulas

O conteúdo fica em `src/curso`:

- `grade.ts`: os títulos dos módulos e das aulas (é o que o site de vendas mostra).
- `modulos/m01.ts` a `m12.ts`: o conteúdo de cada aula (resumo, objetivos, pedido para a IA, tarefa) e o quiz do módulo.

Para mudar o título de uma aula, mude **nos dois lugares**: o sistema confere e avisa na hora se eles não baterem.

**Vídeos:** em cada aula, troque `video: null` pelo link de incorporação do vídeo (YouTube, Panda Video, Bunny ou Vimeo). Exemplo do YouTube: `video: "https://www.youtube-nocookie.com/embed/ID_DO_VIDEO"`. Enquanto for `null`, a aula mostra "O vídeo desta aula chega em breve" e o resto funciona normalmente.

O conteúdo atual das aulas é **provisório** (marcado com `TROCAR`): revise antes de publicar.

## Antes de publicar na internet

- **Endereço do site:** defina a variável `URL_DO_SITE` (ex.: `https://kriazu.com`), senão os links de convite saem com `localhost`.
- **HTTPS:** obrigatório. O cookie de login só funciona com HTTPS em produção.
- **Banco de dados:** hoje é um arquivo SQLite. Ele funciona num servidor com disco que não se apaga (VPS, Railway, Fly.io com volume). Em hospedagens sem disco fixo (como a Vercel), troque para Postgres ou Supabase antes: só o arquivo `src/plataforma/banco.ts` e as consultas mudam.
- **Backup:** copie a pasta `dados` com frequência.
- **LGPD:** os alunos são crianças e adolescentes. A plataforma guarda só nome, e-mail e progresso, e nada aparece para outros alunos. Mesmo assim, publique os termos de uso e a política de privacidade (os links estão em `src/conteudo.ts`) e revise com um advogado.
