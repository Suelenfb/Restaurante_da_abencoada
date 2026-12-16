import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";

export function StorySection() {
  return (
    <section id="sobre" className="story section-wrap">
      <div>
        <div className="eyebrow">NOSSA HISTÓRIA</div>
        <h2>
          Mais que um almoço.
          <br />
          <em>Um lugar para se sentir bem.</em>
        </h2>
      </div>
      <div className="story-copy">
        <p>
          Desde {SITE.foundedYear}, o {SITE.name} faz parte da rotina de quem aprecia uma boa comida
          brasileira. Por aqui, o sabor é caseiro e a recepção é de coração.
        </p>
        <p>
          Nosso self-service é um convite para montar o prato do seu jeito, saborear cada escolha e
          aproveitar uma pausa gostosa no dia.
        </p>
        <a href="#visite" className="text-link">
          Seu lugar à mesa está aqui <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
