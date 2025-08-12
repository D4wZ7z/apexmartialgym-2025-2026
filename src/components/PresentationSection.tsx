import React from 'react';
import { Shield, Users, Trophy, MapPin } from 'lucide-react';

const PresentationSection = () => {
  return (
    <section id="presentation" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="section-title">Le Club</h2>
          <p className="text-lg md:text-xl text-apex-gray leading-relaxed mb-8">
            Situé au cœur de Toulon, Apex Martial Gym est bien plus qu'une simple salle de sport. 
            C'est un lieu où la passion des arts martiaux rencontre l'excellence technique et l'esprit de famille.
          </p>
          <p className="text-lg md:text-xl text-apex-gray leading-relaxed">
            Nos coachs expérimentés vous accompagnent dans votre progression, que vous soyez débutant 
            ou compétiteur confirmé. Rejoignez une communauté unie par les valeurs du respect, 
            de la discipline et du dépassement de soi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="bg-gradient-card p-8 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-red rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-glow-pulse">
                <Shield className="w-8 h-8 text-apex-white" />
              </div>
              <h3 className="text-xl font-bold text-apex-white mb-2">Sécurité</h3>
              <p className="text-apex-gray">
                Entraînements encadrés par des professionnels certifiés
              </p>
            </div>
          </div>

          <div className="text-center group">
            <div className="bg-gradient-card p-8 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-red rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-glow-pulse">
                <Users className="w-8 h-8 text-apex-white" />
              </div>
              <h3 className="text-xl font-bold text-apex-white mb-2">Communauté</h3>
              <p className="text-apex-gray">
                Une famille de pratiquants unis par la passion
              </p>
            </div>
          </div>

          <div className="text-center group">
            <div className="bg-gradient-card p-8 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-red rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-glow-pulse">
                <Trophy className="w-8 h-8 text-apex-white" />
              </div>
              <h3 className="text-xl font-bold text-apex-white mb-2">Excellence</h3>
              <p className="text-apex-gray">
                Formations de haut niveau pour tous les niveaux
              </p>
            </div>
          </div>

          <div className="text-center group">
            <div className="bg-gradient-card p-8 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-red rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-glow-pulse">
                <MapPin className="w-8 h-8 text-apex-white" />
              </div>
              <h3 className="text-xl font-bold text-apex-white mb-2">Localisation</h3>
              <p className="text-apex-gray">
                Au cœur de Toulon, facilement accessible
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PresentationSection;