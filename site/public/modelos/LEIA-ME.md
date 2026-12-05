# Como colocar um personagem da Tripo no site

O site mostra um robô de demonstração até você colocar um modelo seu. Quando o modelo estiver configurado, ele aparece no topo da página (pulando no obby) e na seção "Personagens 3D criados com IA".

## Passo a passo

1. **Gere o personagem na Tripo.** Se quiser que ele se mexa, use a opção de rig e animação da própria Tripo.
2. **Exporte no formato GLB** (um arquivo que termina em `.glb`).
3. **Deixe o arquivo mais leve.** Abra um terminal na pasta onde está o arquivo e rode:

   ```bash
   npx @gltf-transform/cli optimize personagem.glb personagem-otimizado.glb --texture-compress webp
   ```

   Procure deixar o arquivo com menos de 5 MB. Quanto menor, mais rápido o site abre no celular.

4. **Copie o arquivo para esta pasta** (`public/modelos/`). Exemplo: `public/modelos/personagem-otimizado.glb`
5. **Avise o site qual arquivo usar.** Abra `src/conteudo.ts`, procure `modelo3D` e troque o `null` pelo caminho do arquivo:

   ```ts
   export const modelo3D = {
     url: "/modelos/personagem-otimizado.glb" as string | null,
   };
   ```

6. Salve e recarregue a página.

## Bom saber

- **Tamanho e posição:** o site ajusta sozinho a altura do modelo e coloca os pés no chão. Não precisa mexer na escala.
- **Animação:** se o arquivo tiver uma animação com "idle" no nome (personagem parado), ela toca sozinha. Se não tiver, toca a primeira animação do arquivo.
- **Se der erro:** quando o arquivo não carrega, o robô de demonstração aparece no lugar e o navegador mostra um aviso no console. Confira o nome do arquivo e o caminho em `src/conteudo.ts`.
- **Licença:** confirme que o seu plano da Tripo permite usar os modelos em um site comercial.
