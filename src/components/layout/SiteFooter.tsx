import { Instagram, MessageCircle } from "lucide-react";
import { Brand } from "@/components/ui/Brand";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SITE } from "@/data/site";
import { formatAddressInline } from "@/lib/address";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Brand tagline="COMIDA DE VERDADE. CARINHO DE SEMPRE." />
        <div className="footer-social">
          <ExternalLink href={SITE.links.instagram} aria-label="Instagram do restaurante">
            <Instagram size={20} />
          </ExternalLink>
          <ExternalLink href={SITE.links.whatsapp} aria-label="WhatsApp do restaurante">
            <MessageCircle size={20} />
          </ExternalLink>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {SITE.name}. Todos os direitos reservados.</span>
        <span>{formatAddressInline(SITE.address)}</span>
      </div>
    </footer>
  );
}
