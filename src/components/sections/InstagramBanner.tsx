import { ArrowUpRight, Instagram } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SITE } from "@/data/site";

export function InstagramBanner() {
  return (
    <section className="instagram-section">
      <div className="section-wrap instagram-inner">
        <div className="instagram-symbol">
          <Instagram size={34} strokeWidth={1.5} />
        </div>
        <div>
          <div className="eyebrow">UM POUQUINHO DO NOSSO DIA A DIA</div>
          <h2>
            O próximo prato favorito
            <br />
            pode estar no nosso <em>Instagram.</em>
          </h2>
          <p>Acompanhe os sabores, as novidades e os momentos da Abençoada.</p>
        </div>
        <ExternalLink href={SITE.links.instagram} className="button button-red">
          <span>Siga {SITE.instagramHandle}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </ExternalLink>
      </div>
    </section>
  );
}
