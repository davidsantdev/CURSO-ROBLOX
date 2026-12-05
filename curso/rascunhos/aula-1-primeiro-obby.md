# Aula 1: Seu primeiro obby com IA

## Ficha

- **Promessa:** em 20 minutos, você tem um obby com plataformas que somem quando alguém pisa nelas.
- **Vitória do aluno:** jogar o próprio obby no Studio, ver a plataforma sumir debaixo do pé e voltar 3 segundos depois.
- **Duração alvo:** cerca de 23 minutos.
- **Antes de começar, o aluno precisa de:**
  - um computador com Windows ou Mac;
  - o Roblox Studio instalado e uma conta Roblox (sugestão: um vídeo curto separado, de 2 minutos, ensinando a instalar, com o link na descrição);
  - uma IA de conversa aberta no navegador (Claude, ChatGPT) ou o Assistente do próprio Studio. Todas têm plano gratuito para começar.
- **Onde esta aula se encaixa no curso:**
  - módulo 1, "Primeiros passos no Roblox Studio";
  - módulo 2, "A IA como sua dupla de programação";
  - módulo 3, "Luau na prática" (aula "Portas, armadilhas e plataformas").

## Preparação (antes de gravar)

- Monte e salve o obby final desta aula para mostrar na abertura.
- Faça o pedido para a IA 2 ou 3 vezes antes de gravar, para saber o que ela costuma responder. Se alguma resposta vier sem a "trava" (veja a parte "Quando a IA erra"), guarde essa resposta real.
- Aumente o zoom da fonte do editor de scripts do Studio, para o código ser legível no celular.

## Roteiro

### 0:00 Abertura: o resultado primeiro (até 40 s)

**Na tela:** o obby pronto. O personagem pula de plataforma em plataforma, uma plataforma fica transparente, some, o personagem cai, e ela volta.

**Fala sugerida:**
> "Isso aqui é um obby com plataformas que somem. Quem programou essa plataforma fui eu, junto com uma inteligência artificial. Daqui a uns 20 minutos, você vai ter um igual no seu computador, mesmo que nunca tenha programado na vida."

### 0:40 O que você vai fazer hoje (1 min)

**Fala sugerida:**
> "Hoje são quatro passos. Primeiro, você monta o caminho do obby. Depois, pede para a IA o código que faz a plataforma sumir. Aí você cola, testa e entende o que o código faz. E no final você vai ver a IA errando, e vai aprender a consertar. Tem um desafio no fim, e esse obby não vai para o lixo: a gente continua dele na próxima aula."

### 1:40 Criar o mapa (1 min)

1. Abra o Roblox Studio e entre com sua conta.
2. Escolha o modelo **Baseplate**: um chão cinza grande, com um ponto de nascimento.
3. Explique as duas janelas que o aluno vai usar o tempo todo:
   - **Explorer:** a lista de tudo que existe no jogo.
   - **Properties:** as características da peça selecionada (cor, tamanho, se é sólida).
   - Se elas não aparecerem, abra pela aba **View**.

**Fala sugerida:**
> "Esse bloco com um desenho no meio é o SpawnLocation, o lugar onde o seu personagem nasce. O obby vai começar daqui."

### 2:40 Montar o caminho (4 min)

1. Na aba **Home**, clique em **Part**. Uma peça aparece no mapa.
   > "Part é qualquer peça do jogo: chão, parede, plataforma. Tudo começa com uma Part."
2. Use a ferramenta de tamanho (**Scale**) para fazer uma plataforma larga e baixa, mais ou menos 6 × 1 × 6.
3. Use a ferramenta de mover (**Move**) para colocar a plataforma na frente do SpawnLocation, um pouco mais alta que o chão.
4. Em **Properties**, marque **Anchored**.
   > "Anchored prende a peça no lugar. Sem isso, a plataforma cai quando o jogo começa."
5. Mude a cor em **Properties** (Color), para o obby ficar com a sua cara.
6. Aperte **Ctrl+D** para duplicar a plataforma e monte um caminho de 4 plataformas, com um espaço que dê para pular entre elas.
7. No Explorer, dê dois cliques na segunda plataforma e mude o nome para **PlataformaQueSome**.

**Erro comum de quem está começando (não é da IA):** esquecer o Anchored. Mostre isso de propósito: desmarque o Anchored de uma plataforma, aperte Play e veja ela cair.
> "Se as suas plataformas caíram, faltou marcar Anchored. Todo mundo esquece isso no começo."

### 6:40 Primeiro teste: a primeira vitória (2 min)

1. Aperte **Play** (ou F5).
2. Pule de plataforma em plataforma até o fim.
3. Aperte **Stop** (ou Shift+F5) para voltar a editar.

**Fala sugerida:**
> "Pronto: você já tem um obby. Simples, mas é seu. Agora vamos deixar ele mais difícil."

### 8:40 Pedido para a IA (2 min)

**Na tela, o pedido exato:**

> Estou fazendo um obby no Roblox Studio. Escreva um Script em Luau para colocar dentro de uma Part. Quando um jogador pisar na plataforma, ela deve ficar transparente aos poucos, em 1 segundo, e deixar de ser sólida. Depois de 3 segundos, ela volta ao normal. Só jogadores podem ativar o efeito. Explique o código em português, para quem nunca programou.

**Por que o pedido foi escrito assim** (explique apontando cada parte):

- **"obby no Roblox Studio":** a IA entende o contexto e usa Luau, a linguagem dos jogos do Roblox.
- **"dentro de uma Part":** a IA sabe onde o código vai ficar e escreve o código certo para esse lugar.
- **"1 segundo", "3 segundos":** número no pedido é menos chute na resposta.
- **"Só jogadores":** diz quem ativa o efeito.
- **"Explique em português":** você não quer só o código, quer entender o código.

**Fala sugerida:**
> "Você não precisa saber Luau para pedir. Mas vai precisar entender o que a IA devolveu. E é isso que a gente faz agora."

### 10:40 Colar o script e testar: a segunda vitória (2 min)

1. No Explorer, passe o mouse sobre **PlataformaQueSome**, clique no **+** e escolha **Script**.
   > "Script é um arquivo de código. Colocado dentro da plataforma, ele controla a plataforma."
2. Apague a linha `print("Hello world!")` e cole o código da IA.
3. Aperte **Play** e pise na plataforma. Ela some, você cai e, 3 segundos depois, ela volta.

### Código

**Onde o script fica:** dentro da plataforma (Workspace > PlataformaQueSome > Script).

**Status: testar no Studio antes de gravar.** A resposta da IA vai vir com outras palavras e outra organização. Use a resposta real da IA na gravação, desde que ela faça a mesma coisa. Este código é o gabarito para conferir:

```lua
-- Script dentro da plataforma (Workspace > PlataformaQueSome > Script)
local plataforma = script.Parent
local sumindo = false -- trava: impede que o efeito comece duas vezes ao mesmo tempo

plataforma.Touched:Connect(function(parte)
	if sumindo then return end -- se já está sumindo, ignora o toque

	-- Só continua se quem encostou for um personagem (personagens têm um Humanoid)
	local personagem = parte.Parent
	if not personagem or not personagem:FindFirstChildOfClass("Humanoid") then return end

	sumindo = true

	-- Fica transparente aos poucos: 10 passos de 0,1 segundo = 1 segundo
	for i = 1, 10 do
		plataforma.Transparency = i / 10
		task.wait(0.1)
	end
	plataforma.CanCollide = false -- deixa de ser sólida: o jogador cai

	task.wait(3) -- espera 3 segundos

	-- Volta ao normal e libera a trava
	plataforma.Transparency = 0
	plataforma.CanCollide = true
	sumindo = false
end)
```

### 12:40 Entendendo o código (4 min)

Explique em blocos, selecionando cada trecho no editor enquanto fala:

1. **`local plataforma = script.Parent`**
   > "`script.Parent` é quem está segurando este script: a plataforma. `local` cria um nome para guardar alguma coisa. A partir daqui, `plataforma` é a nossa peça."
2. **`plataforma.Touched:Connect(function(parte) ... end)`**
   > "Touched é um aviso que o Roblox dá quando alguma coisa encosta na peça. `Connect` quer dizer: quando esse aviso chegar, rode este código. `parte` é o pedaço que encostou, um pé, por exemplo."
3. **A checagem do Humanoid**
   > "Todo personagem tem um Humanoid, que é o que faz ele andar, pular e ter vida. Se quem encostou não tem Humanoid, não é um jogador, e o código para aqui."
4. **O `for` com `Transparency`**
   > "O `for` repete 10 vezes. Transparency 0 é totalmente visível, 1 é invisível. A cada volta, a plataforma fica 10% mais transparente e o código espera 0,1 segundo com `task.wait`."
5. **`CanCollide = false`**
   > "CanCollide diz se a peça é sólida. Com `false`, o personagem atravessa e cai."
6. **`task.wait(3)` e a volta ao normal**
   > "Espera 3 segundos e deixa tudo como era antes."

**Pergunta para o aluno pausar o vídeo:**
> "Pausa aí: onde você mexeria para a plataforma voltar mais rápido?"

(Resposta: no número do `task.wait(3)`.)

### 16:40 Quando a IA erra (3 min)

**O erro:** um código sem a trava (`sumindo`). Ele roda sem nenhuma mensagem de erro, mas o jogo fica estranho: a plataforma pisca, volta antes da hora e some de novo.

**Como mostrar com honestidade:**
- Se a IA esqueceu a trava em alguma resposta (é um esquecimento comum), grave essa resposta real.
- Se ela acertou de primeira, diga isso e mostre o que aconteceria sem a trava: apague as linhas da trava e teste.
- Nunca diga que a IA errou se ela não errou.

**Por que acontece** (fala sugerida):
> "O Touched não avisa uma vez só. Ele avisa a cada pé, a cada passo. Sem a trava, o efeito começa várias vezes ao mesmo tempo, e uma volta atropela a outra. Repara: o código parece certo e o Studio não mostrou nenhum erro. Mesmo assim, o jogo ficou errado. É por isso que no curso você aprende a ler o código. A IA é rápida, mas quem confere é você."

**Pedido de correção para a IA:**

> A plataforma está piscando e voltando antes da hora quando eu fico em cima dela. Acho que o Touched está disparando várias vezes. Corrija o script para o efeito não começar de novo enquanto ainda está acontecendo.

Mostre que a IA adiciona a trava, teste de novo e explique:
> "Isso tem até nome: debounce. É uma trava que impede o código de começar de novo antes de terminar. Você vai usar essa ideia de novo na próxima aula."

### 19:40 Desafio (1 min)

1. Faça a plataforma voltar em 1,5 segundo.
2. Faça a plataforma ficar vermelha enquanto some e voltar à cor original. Dica: pergunte para a IA como mudar a cor de uma Part por código.
3. Bônus: duplique a PlataformaQueSome com Ctrl+D. O script vai junto, e agora as duas somem. Monte um obby inteiro assim.

> "Grave a tela do seu obby e mostre para um amigo."

### 20:40 Ponte para o curso (1 min 30 s)

**Na tela:** a seção "O que você vai aprender" do site, com os módulos 1, 2 e 3 destacados.

**Fala sugerida:**
> "O que você fez hoje é um pedaço de três módulos do curso: o Studio, pedir código para a IA e Luau na prática. No curso completo, esse mesmo obby ganha fases, placar, progresso salvo, loja e personagens 3D que você gera com IA."

Sem venda nesta aula: só mostrar o caminho.

### 22:10 Próxima aula (30 s)

**Na tela (10 segundos):** o mesmo obby com checkpoints e um placar de moedas no canto, com as moedas subindo.

**Fala sugerida:**
> "Na próxima aula, seu obby ganha checkpoints e moedas, com o seu nome no placar. E você vai aprender a pedir as coisas para a IA do jeito que ela mais acerta."

### 22:40 Chamada (30 s)

1. Salve o projeto: menu **File > Save to File**. Guarde bem o arquivo, porque a aula 2 continua dele.
2. "O link da aula 2 está na descrição." `[TROCAR: link da aula 2]`

Nada de oferta do curso nesta aula.

## Lista de gravação

- [ ] Obby final desta aula pronto e salvo, para a abertura
- [ ] Código testado no Studio (versão com trava e versão sem trava)
- [ ] Resposta real da IA guardada, se ela esqueceu a trava em algum teste
- [ ] Zoom na fonte do Studio, legível no celular
- [ ] Notificações do computador desligadas
- [ ] Nenhum dado pessoal visível na tela (e-mail, nome de usuário de outra pessoa)
- [ ] Nomes dos botões do Studio conferidos na versão atual (Home, Part, Explorer, Properties, Play)

## Material de apoio

Para colocar na descrição do vídeo ou numa página de apoio:

**Pedido para a IA:**
> Estou fazendo um obby no Roblox Studio. Escreva um Script em Luau para colocar dentro de uma Part. Quando um jogador pisar na plataforma, ela deve ficar transparente aos poucos, em 1 segundo, e deixar de ser sólida. Depois de 3 segundos, ela volta ao normal. Só jogadores podem ativar o efeito. Explique o código em português, para quem nunca programou.

**Pedido de correção:**
> A plataforma está piscando e voltando antes da hora quando eu fico em cima dela. Acho que o Touched está disparando várias vezes. Corrija o script para o efeito não começar de novo enquanto ainda está acontecendo.

**Código final:** o código da seção "Código" acima.

**Próxima aula:** `[TROCAR: link da aula 2]`

## Divulgação

**Título do vídeo:** Crie seu primeiro obby no Roblox com IA em 20 minutos

**Descrição:**
> Nesta aula grátis, você monta um obby no Roblox Studio e usa a inteligência artificial para programar plataformas que somem quando alguém pisa nelas. Não precisa saber programar: você vê o pedido feito para a IA, o código e a explicação de cada parte. No fim, tem um desafio para deixar o obby com a sua cara.
>
> Aula 2: [TROCAR: link]
>
> Este conteúdo não tem vínculo com a Roblox Corporation.

**Ideia de thumbnail:** um personagem caindo de uma plataforma meio transparente, com o rosto surpreso. Texto: "Obby com IA" e um selo "20 min".

**Lembrete por e-mail:**
- Assunto: Sua aula 1 está no ar: seu primeiro obby com IA
- Texto: Oi! A primeira aula grátis já está disponível. Em uns 20 minutos, você monta um obby e usa a IA para programar uma plataforma que some. Assista aqui: [TROCAR: link], e guarde o projeto, porque a aula 2 continua dele.

**Lembrete por WhatsApp:**
> A aula 1 está no ar! Hoje você cria seu primeiro obby e usa a IA para programar uma plataforma que some. Link: [TROCAR: link]

## Checklist

1. O aluno termina com algo funcionando, feito por ele? **Sim:** obby com plataforma que some.
2. A primeira coisa funciona antes dos 10 minutos? **Sim:** o primeiro teste do obby é por volta dos 7 minutos.
3. Dá para acompanhar sem nunca ter programado? **Sim:** cada termo novo é explicado na primeira vez.
4. A aula vale por si só, mesmo para quem nunca comprar o curso? **Sim:** o obby fica pronto e funcionando.
5. A ponte para o curso aparece naturalmente, sem interromper o ensino? **Sim:** só no fim, por 1 minuto e meio.
6. Tem pelo menos um erro da IA mostrado e corrigido? **Sim:** a falta da trava, mostrada só se for real ou explicada como "o que aconteceria".
7. Nenhuma promessa de renda, nenhum dado inventado, nenhuma urgência falsa? **Sim:** a aula não fala de dinheiro nem de prazo.
8. O código está marcado para teste no Studio e diz onde cada script fica? **Sim.**
9. A linguagem serve para um aluno de 12 anos e não constrange um adulto? **Sim.**
10. Os fatos batem com `site/src/conteudo.ts`? **Sim:** módulos 1, 2 e 3 com os nomes do site. Preço e garantia não aparecem nesta aula.
