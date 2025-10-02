import { ReactNode } from "react";
import heroImage from "@assets/generated_images/Mountain_cabins_at_sunset_337dc0f4.png";

interface HeroSectionProps {
  children: ReactNode;
}

export default function HeroSection({ children }: HeroSectionProps) {
  return (
    <div className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-900/30 to-green-900/40" />
      </div>
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-3 md:mb-4 drop-shadow-lg" data-testid="text-hero-title">
            Tu Refugio en las Sierras de San Luis
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-medium drop-shadow-md" data-testid="text-hero-subtitle">
            Cabañas frente al lago en Potrero de los Funes
          </p>
          <p className="text-sm md:text-base text-white/80 mt-3 drop-shadow-md" data-testid="text-hero-trust">
            Reservá directo por WhatsApp - Sin comisiones
          </p>
        </div>
        
        <div className="w-full max-w-5xl">
          {children}
        </div>
      </div>
    </div>
  );
}
