import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-apex-black/95 backdrop-blur-md shadow-card' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img 
              src="/apex-logo.png" 
              alt="Apex Martial Gym" 
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-apex-white">Apex Martial Gym</h1>
              <p className="text-sm text-apex-gray">Toulon</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('accueil')} className="nav-link">
              Accueil
            </button>
            <button onClick={() => scrollToSection('presentation')} className="nav-link">
              Le Club
            </button>
            <button onClick={() => scrollToSection('coachs')} className="nav-link">
              Coachs
            </button>
            <button onClick={() => scrollToSection('galerie')} className="nav-link">
              Galerie
            </button>
            <button onClick={() => scrollToSection('planning')} className="nav-link">
              Planning
            </button>
            <button onClick={() => scrollToSection('tarifs')} className="nav-link">
              Tarifs
            </button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">
              Contact
            </button>
          </nav>

          {/* CTA Button - Desktop */}
          <Button 
            className="hidden lg:block hero-button"
            onClick={() => scrollToSection('contact')}
          >
            Réserver un essai gratuit
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-apex-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-apex-red/20">
            <div className="flex flex-col space-y-4 pt-4">
              <button onClick={() => scrollToSection('accueil')} className="nav-link text-left">
                Accueil
              </button>
              <button onClick={() => scrollToSection('presentation')} className="nav-link text-left">
                Le Club
              </button>
              <button onClick={() => scrollToSection('coachs')} className="nav-link text-left">
                Coachs
              </button>
              <button onClick={() => scrollToSection('galerie')} className="nav-link text-left">
                Galerie
              </button>
              <button onClick={() => scrollToSection('planning')} className="nav-link text-left">
                Planning
              </button>
              <button onClick={() => scrollToSection('tarifs')} className="nav-link text-left">
                Tarifs
              </button>
              <button onClick={() => scrollToSection('contact')} className="nav-link text-left">
                Contact
              </button>
              <Button 
                className="hero-button w-full mt-4"
                onClick={() => scrollToSection('contact')}
              >
                Réserver un essai gratuit
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;