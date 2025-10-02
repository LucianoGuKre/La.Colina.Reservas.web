import { Phone, Instagram } from "lucide-react";

interface ContactSectionProps {
  whatsapp: string;
  instagram: string;
  onWhatsAppClick: () => void;
}

export default function ContactSection({ whatsapp, instagram, onWhatsAppClick }: ContactSectionProps) {
  return (
    <div className="bg-card rounded-xl shadow-xl p-6 md:p-8 border-2 border-card-border">
      <h3 className="text-2xl md:text-3xl font-display font-bold text-card-foreground mb-6 text-center" data-testid="text-contact-title">
        Contacto
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto">
        <button
          onClick={onWhatsAppClick}
          className="flex items-center justify-center bg-gradient-to-r from-chart-4 to-chart-4 text-white font-bold py-4 px-6 rounded-md hover-elevate active-elevate-2 transition-all shadow-md"
          data-testid="button-whatsapp"
        >
          <Phone className="w-6 h-6 mr-3" />
          <div className="text-left">
            <div className="text-sm opacity-90">WhatsApp</div>
            <div className="text-base">Solo mensajes</div>
          </div>
        </button>
        
        <a
          href={`https://instagram.com/${instagram.replace("@", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-4 px-6 rounded-md hover-elevate active-elevate-2 transition-all shadow-md"
          data-testid="link-instagram"
        >
          <Instagram className="w-6 h-6 mr-3" />
          <div className="text-left">
            <div className="text-sm opacity-90">Instagram</div>
            <div className="text-base">{instagram}</div>
          </div>
        </a>
      </div>
      <p className="text-center text-muted-foreground mt-6 text-sm" data-testid="text-contact-message">
        Respondemos todos los mensajes a la brevedad
      </p>
    </div>
  );
}
