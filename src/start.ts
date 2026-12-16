import { createCsrfMiddleware, createMiddleware, createStart } from "@tanstack/react-start";
import { renderErrorPage } from "./lib/error-page";

// Devolve uma página de erro amigável quando a renderização no servidor falha.
const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Ao existir src/start.ts, o TanStack Start deixa de instalar a proteção CSRF automaticamente.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
