import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { DISHES } from "@/data/dishes";
import { SITE } from "@/data/site";

export function MenuSection() {
  return (
    <section id="cardapio" className="menu-section section-wrap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">DA NOSSA COZINHA PARA A SUA MESA</div>
          <h2>
            Sabores que <em>abraçam.</em>
          </h2>
        </div>
        <ExternalLink href={SITE.links.whatsapp} className="text-link">
          Consulte o cardápio do dia <ArrowUpRight size={19} />
        </ExternalLink>
      </div>

      <div className="dish-grid">
        {DISHES.map((dish) => (
          <article className="dish-card" key={dish.name}>
            <div className="dish-image">
              <img src={dish.image} alt={dish.name} width={738} height={415} loading="lazy" />
              <span>{dish.label}</span>
            </div>
            <div className="dish-body">
              <h3>{dish.name}</h3>
              <p>{dish.detail}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="menu-note">
        Um gostinho da nossa cozinha. A seleção de pratos pode variar — consulte as opções do dia
        pelo WhatsApp.
      </p>
    </section>
  );
}
