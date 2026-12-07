# Site do curso "Aprenda a fazer jogos no Roblox com IA"

Página de vendas do curso, feita com Next.js, Tailwind CSS e cenas 3D com Three.js.

## Como ver o site no seu computador

1. Abra um terminal nesta pasta (`site`).
2. Na primeira vez, instale as dependências: `npm install`
3. Rode `npm run dev`
4. Abra http://localhost:3000 no navegador.

## Onde mudar os textos

Todos os textos, preços e links ficam em um só arquivo: `src/conteudo.ts`.

Procure a palavra **TROCAR** nesse arquivo. Ela marca o que ainda é provisório:

- nome da marca;
- link do checkout da Cakto (`linkCheckout`; enquanto estiver vazio, os botões levam para a seção de oferta). O passo a passo da Cakto, do webhook e do e-mail está em `PLATAFORMA.md`;
- e-mail de contato, CNPJ, links dos termos de uso e da política de privacidade;
- preço e parcelamento;
- os jogos do curso (`projetos`) e a grade de módulos e aulas;
- nome, foto e apresentação do professor;
- tempo de acesso ao curso e política para menores de idade.

## Personagens 3D da Tripo

O site já está pronto para receber modelos 3D. Enquanto não existe um modelo, aparece um robô de demonstração feito de blocos.

O passo a passo está em `public/modelos/LEIA-ME.md`.

## Apresentação do curso

Em http://localhost:3000/apresentacao fica a apresentação em slides que mostra os 5 jogos do curso. Os textos e a fala sugerida de cada slide estão em `src/apresentacao.ts`. Como apresentar, gravar e o que trocar: `../aulas-gratuitas/00-plano-da-apresentacao.md`.

## Onde fica cada parte

- `src/app/page.tsx`: a ordem das seções da página.
- `src/components/secoes/`: uma seção por arquivo (Hero, Resumo, Como funciona, Demonstração da IA, Personagens 3D, Módulos, Para quem é, Professor, Oferta, Para os pais, Dúvidas, Chamada final, Rodapé).
- `src/components/3d/`: as cenas 3D (o obby do topo, a vitrine do personagem e as maquetes dos jogos em `kits.ts`).
- `src/components/apresentacao/`: os slides e a navegação da apresentação.
- `src/app/globals.css`: cores, fontes e o estilo dos "tijolos" e botões.

## Antes de publicar

- Preencha tudo que está marcado com TROCAR.
- Escreva os termos de uso e a política de privacidade (o público inclui menores de idade, então a LGPD exige cuidado extra).
- Confirme que o seu plano da Tripo permite uso comercial dos modelos.
