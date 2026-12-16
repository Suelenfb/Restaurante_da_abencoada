/** Página HTML mínima devolvida pelo servidor quando a renderização falha (erro 500). */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Restaurante da Abençoada</title>
  </head>
  <body style="margin:0;min-height:100vh;display:grid;place-items:center;padding:0 16px;font-family:'DM Sans',system-ui,sans-serif;background:oklch(0.985 0.009 85);color:oklch(0.23 0.012 65);text-align:center">
    <main>
      <h1 style="margin:0 0 8px;font-family:'Playfair Display',Georgia,serif;font-size:24px;font-weight:500">Esta página não carregou</h1>
      <p style="margin:0 0 24px;font-size:14px;color:oklch(0.49 0.013 65)">Algo deu errado do nosso lado. Tente atualizar a página em instantes.</p>
      <a href="/" style="display:inline-block;padding:14px 22px;border-radius:5px;background:oklch(0.86 0.17 86);color:oklch(0.2 0.014 65);font-size:13px;font-weight:700;text-decoration:none">Voltar ao início</a>
    </main>
  </body>
</html>`;
}
