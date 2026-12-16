import { MessageCircle } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SITE } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <ExternalLink
      className="floating-whatsapp"
      href={SITE.links.whatsapp}
      aria-label="Conversar pelo WhatsApp"
    >
      <MessageCircle size={27} />
      <span>Vamos conversar?</span>
    </ExternalLink>
  );
}
