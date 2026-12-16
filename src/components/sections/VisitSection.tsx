import { Fragment } from "react";
import { ArrowUpRight, Clock3, MapPin, MessageCircle } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { OPENING_HOURS, SITE } from "@/data/site";
import { formatAddressLines } from "@/lib/address";

export function VisitSection() {
  return (
    <section id="visite" className="visit-section section-wrap">
      <div>
        <div className="eyebrow">VENHA NOS VISITAR</div>
        <h2>
          Tem sempre um lugar
          <br />
          <em>para você por aqui.</em>
        </h2>
        <p>
          Boa comida, uma conversa gostosa e o carinho de sempre.
          <br />
          Esperamos você em {SITE.address.city}.
        </p>
        <ExternalLink className="button button-red" href={SITE.links.whatsapp}>
          <MessageCircle size={19} /> Vamos conversar <ArrowUpRight size={19} />
        </ExternalLink>
      </div>

      <div className="visit-card">
        <div className="visit-detail">
          <MapPin size={23} />
          <div>
            <h3>Onde estamos</h3>
            <p>
              {formatAddressLines(SITE.address).map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>
            <ExternalLink className="text-link" href={SITE.links.maps}>
              Como chegar <ArrowUpRight size={16} />
            </ExternalLink>
          </div>
        </div>

        <div className="visit-detail">
          <Clock3 size={23} />
          <div>
            <h3>Dias e horários</h3>
            <dl className="opening-hours" aria-label="Horários de funcionamento">
              {OPENING_HOURS.map(({ day, hours }) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd className={hours ? undefined : "closed-day"}>{hours ?? "Fechado"}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
