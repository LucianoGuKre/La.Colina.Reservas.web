import { ReactNode } from "react";
import heroImage from "@assets/generated_images/Mountain_cabins_at_sunset_337dc0f4.png";

interface HeroSectionProps {
  children: ReactNode;
}

export default function HeroSection({ children }: HeroSectionProps) {
  return (
    <div className="relative h-[85vh] md:h-[80vh] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-900/30 to-green-900/40" />
      </div>
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 pt-8 pb-6">
        <div className="text-center mb-6 md:mb-12 max-w-4xl bg-black/30 backdrop-blur-sm rounded-2xl p-4 md:p-8">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-display font-extrabold text-white mb-2 md:mb-4 leading-tight" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }} data-testid="text-hero-title">
            Tu Refugio en las Sierras de San Luis
          </h1>
          <p className="text-sm md:text-lg lg:text-xl text-white/95 font-medium leading-snug" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }} data-testid="text-hero-subtitle">
            Departamentos frente al lago en Potrero de los Funes
          </p>
          <p className="text-xs md:text-base text-white/90 mt-2 md:mt-3" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }} data-testid="text-hero-trust">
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
