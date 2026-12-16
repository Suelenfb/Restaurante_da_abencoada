# Convenções do projeto

- Mantenha as seções da página única em `src/components/sections/` e a composição em `src/routes/index.tsx`. Estilos ficam em `src/styles/*.css`, um arquivo por seção, para separar marcação/TypeScript de CSS.
- Textos, contatos, endereço e horários ficam em `src/data/`, nunca duplicados nos componentes.
- Imagens e vídeo ficam em `src/assets/` e são importados pelos componentes. Só o favicon e o `robots.txt` ficam em `public/`.
- A ordem dos imports em `src/styles/index.css` importa: regras de mesma especificidade seguem a ordem da cascata.
- Vídeo de fundo: mudo, inline, em loop e com poster. O autoplay só é ativado depois de checar `prefers-reduced-motion`, e deve haver botão de pausa para o visitante manter o controle (ver `useBackgroundVideo`).
- Não edite `src/routeTree.gen.ts`: é gerado automaticamente.
