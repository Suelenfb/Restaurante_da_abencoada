import { ArrowDown, ArrowUpRight, MapPin, MessageCircle, Pause, Play } from "lucide-react";
import heroVideo from "@/assets/video/hero.mp4";
import poster from "@/assets/images/restaurant-poster.png";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SITE } from "@/data/site";
import { useBackgroundVideo } from "@/hooks/useBackgroundVideo";

export function Hero() {
  const { videoProps, isPlaying, isHydrated, toggle } = useBackgroundVideo();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-poster"
        src={poster}
        width={1920}
        height={1080}
        alt="Buffet com pratos típicos brasileiros"
        fetchPriority="high"
      />
      <video
        className="hero-video"
        src={heroVideo}
        poster={poster}
        aria-label={`Vídeo do buffet do ${SITE.name}`}
        {...videoProps}
      />
      <div className="hero-shade" />

      <div className="hero-content">
        <div className="eyebrow hero-eyebrow">
          <span /> COMIDA BRASILEIRA. FEITA COM CARINHO.
        </div>
        <h1 id="hero-title">
          Tem sabor de casa.
          <br />
          Tem carinho.
          <br />
          <em>Tem Abençoada.</em>
        </h1>
        <p>
          Uma boa comida tem o poder de reunir.
          <br />
          Desde {SITE.foundedYear}, servimos o melhor da nossa cozinha
          <br />
          para fazer do seu almoço um momento especial.
        </p>
        <div className="hero-actions">
          <a href="#cardapio" className="button button-yellow">
            Conheça nossos sabores <ArrowUpRight size={19} />
          </a>
          <ExternalLink href={SITE.links.whatsapp} className="hero-contact">
            <MessageCircle size={19} /> Chame no WhatsApp
          </ExternalLink>
        </div>
      </div>

      <div className="hero-bottom">
        <a href="#sobre">
          <ArrowDown size={17} /> SINTA-SE EM CASA
        </a>
        <span>
          <MapPin size={16} /> {SITE.address.city}, {SITE.address.state}
        </span>
        {isHydrated && (
          <button onClick={toggle} aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}>
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>
        )}
      </div>
    </section>
  );
}
