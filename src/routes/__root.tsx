import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { NotFound, RouteError } from "@/components/StatusPages";
import { SITE } from "@/data/site";
import appCss from "@/styles/index.css?url";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap";

export const Route = createRootRoute({
  // Metadados padrão do site. Cada rota (inclusive "/") define os seus próprios.
  // Não adicione og:image/twitter:image aqui: toda página sem imagem própria herdaria a do root.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE.name },
      {
        name: "description",
        content: `Comida brasileira feita com carinho, em ${SITE.address.city}, desde ${SITE.foundedYear}.`,
      },
      { name: "author", content: SITE.name },
      { property: "og:title", content: SITE.name },
      {
        property: "og:description",
        content: `Comida brasileira feita com carinho, desde ${SITE.foundedYear}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS_URL },
    ],
  }),
  shellComponent: RootShell,
  component: Outlet,
  notFoundComponent: NotFound,
  errorComponent: RouteError,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
