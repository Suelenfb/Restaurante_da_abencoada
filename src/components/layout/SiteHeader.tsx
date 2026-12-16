import { useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { Brand } from "@/components/ui/Brand";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SITE } from "@/data/site";

const NAV_LINKS = [
  { href: "#sobre", label: "Nossa história" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#visite", label: "Venha nos visitar" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Brand
        ariaLabel={`${SITE.name} — início`}
        tagline={`RESTAURANTE • DESDE ${SITE.foundedYear}`}
      />

      <nav
        aria-label="Navegação principal"
        className={menuOpen ? "navigation is-open" : "navigation"}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>

      <ExternalLink className="button button-yellow header-contact" href={SITE.links.whatsapp}>
        <MessageCircle size={17} /> Fale com a gente <ArrowUpRight size={17} />
      </ExternalLink>

      <button
        className="mobile-toggle"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
