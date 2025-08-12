import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="accueil" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-apex-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-apex-white mb-6 leading-tight">
            <span className="block">APEX</span>
            <span className="block text-apex-red">MARTIAL GYM</span>
            <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-apex-gray">TOULON</span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-apex-white font-medium mb-12 max-w-4xl mx-auto">
            Devenez la meilleure version de vous-même
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              className="hero-button text-lg px-12 py-6"
              onClick={scrollToContact}
            >
              Réserver un essai gratuit
            </Button>
            
            <Button 
              variant="outline" 
              className="text-lg px-12 py-6 border-2 border-apex-white text-apex-white hover:bg-apex-white hover:text-apex-black transition-all duration-300"
              onClick={() => document.getElementById('presentation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Découvrir le club
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-apex-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-apex-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;