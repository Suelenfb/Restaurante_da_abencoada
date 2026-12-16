import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="status-page">
      <div className="status-card">
        <p className="status-code">404</p>
        <h1>Página não encontrada</h1>
        <p className="status-message">A página que você procura não existe ou foi movida.</p>
        <div className="status-actions">
          <Link to="/" className="button button-yellow">
            Voltar ao início
          </Link>
        </div>
      </div>
    </main>
  );
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);

  return (
    <main className="status-page">
      <div className="status-card">
        <h1>Esta página não carregou</h1>
        <p className="status-message">
          Algo deu errado do nosso lado. Tente atualizar ou volte ao início.
        </p>
        <div className="status-actions">
          <button
            className="button button-yellow"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Tentar de novo
          </button>
          <a href="/" className="button button-outline">
            Voltar ao início
          </a>
        </div>
      </div>
    </main>
  );
}
