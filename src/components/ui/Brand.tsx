import logo from "@/assets/images/restaurant-logo.png";
import { SITE } from "@/data/site";

interface BrandProps {
  tagline: string;
  ariaLabel?: string;
}

/** Logotipo + nome do restaurante, usado no cabeçalho e no rodapé. */
export function Brand({ tagline, ariaLabel }: BrandProps) {
  return (
    <a href="#inicio" className="brand" aria-label={ariaLabel}>
      <img src={logo} width={108} height={71} alt={SITE.name} />
      <span>
        DA ABENÇOADA<small>{tagline}</small>
      </span>
    </a>
  );
}
