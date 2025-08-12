import React from 'react';
import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-apex-black py-12 border-t border-apex-red/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/apex-logo.png" 
                alt="Apex Martial Gym" 
                className="h-10 w-auto"
              />
              <div>
                <h3 className="text-xl font-bold text-apex-white">Apex Martial Gym</h3>
                <p className="text-apex-red">Toulon</p>
              </div>
            </div>
            <p className="text-apex-gray mb-6 max-w-md">
              Devenez la meilleure version de vous-même avec nos disciplines de combat : 
              MMA, JJB, Grappling et Kick Boxing. Une communauté, une passion, une excellence.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-apex-dark-gray rounded-full flex items-center justify-center hover:bg-gradient-red transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="w-5 h-5 text-apex-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-apex-dark-gray rounded-full flex items-center justify-center hover:bg-gradient-red transition-all duration-300 transform hover:scale-110"
              >
                <Facebook className="w-5 h-5 text-apex-white" />
              </a>
              <a 
                href="mailto:contact@apexmartialgym.fr" 
                className="w-10 h-10 bg-apex-dark-gray rounded-full flex items-center justify-center hover:bg-gradient-red transition-all duration-300 transform hover:scale-110"
              >
                <Mail className="w-5 h-5 text-apex-white" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-apex-white font-bold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('accueil')}
                  className="text-apex-gray hover:text-apex-red transition-colors duration-300"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('presentation')}
                  className="text-apex-gray hover:text-apex-red transition-colors duration-300"
                >
                  Le Club
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('coachs')}
                  className="text-apex-gray hover:text-apex-red transition-colors duration-300"
                >
                  Nos Coachs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('planning')}
                  className="text-apex-gray hover:text-apex-red transition-colors duration-300"
                >
                  Planning
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('tarifs')}
                  className="text-apex-gray hover:text-apex-red transition-colors duration-300"
                >
                  Tarifs
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-apex-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-apex-red mt-0.5 flex-shrink-0" />
                <span className="text-apex-gray">Toulon, Var (83)</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-5 h-5 text-apex-red mt-0.5 flex-shrink-0" />
                <span className="text-apex-gray">contact@apexmartialgym.fr</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-apex-red/20 mt-8 pt-8 text-center">
          <p className="text-apex-gray">
            © {new Date().getFullYear()} Apex Martial Gym Toulon. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;