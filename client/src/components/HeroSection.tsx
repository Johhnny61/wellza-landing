import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@assets/stock_images/textile_manufacturin_a6a56705.jpg";
import logoFull from "@assets/wellza_full.png";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[85vh] lg:h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-sidebar-accent-foreground/90 via-sidebar-accent-foreground/70 to-sidebar-accent-foreground/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center text-white">
      <img 
                  src={logoFull}
                  alt="WELLZA Logo" 
                  className="h-[300px] w-[500px] mx-auto object-cover"
                />
        <p className="text-xl md:text-2xl lg:text-3xl mb-4 font-semibold">
          Профессиональный пошив второго слоя одежды
        </p>
        <p className="text-base md:text-lg lg:text-xl mb-8 max-w-3xl mx-auto opacity-90">
          Качество, проверенное временем. Индивидуальный подход к каждому заказу.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="secondary"
            className="w-full sm:w-auto text-base md:text-lg px-8"
            onClick={() => scrollToSection('catalog')}
            data-testid="button-view-catalog"
          >
            Смотреть каталог
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="w-full sm:w-auto text-base md:text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            onClick={() => scrollToSection('contact')}
            data-testid="button-contact-us"
          >
            <Phone className="mr-2 h-5 w-5" />
            Связаться с нами
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}
