import React, { useState } from 'react';
import coachMMA from '@/assets/coach-mma.jpg';
import coachJJB from '@/assets/coach-jjb.jpg';
import coachgrr from '@/assets/coach-grappling.jpg';
import coachKickboxing from '@/assets/coach-kickboxing.jpeg';

interface Coach {
  name: string;
  discipline: string;
  image: string;
  description: string;
}

const coaches: Coach[] = [
  {
    name: "Coach MMA",
    discipline: "Mixed Martial Arts",
    image: coachMMA,
    description: " Julien « Boyka » Lopez est connu pour son explosivité et son agressivité ! Combattant professionnel c’est 7 victoires et 3 défaites ainsi que que 20 victoires et 6 défaites en amateur. Pédagogue et compétiteur il encadrera le cour MMA du vendredi soir. Combattant PFL & Cage Warrior "
  },
  {
    name: "Coach JJB", 
    discipline: "Jiu-Jitsu Brésilien",
    image: coachJJB,
    description: "Pratiquant de Jiu Jitsu Brésilien et Grappling depuis 11 ans et professeur depuis 5 ans, il enseigne le JJB avec passion et pédagogie. Compétiteur actif sur le circuit national et international, il saura vous donnez goût à la compétition. Champion de France & en équipe de France Newaza 2022."
  },
  {
    name: "Coach Grappling",
    discipline: "Grappling",
    image: coachgrr,
    description: "Maître en grappling, focus sur les techniques de soumission et le contrôle."
  },
  {
    name: "Coach Kick Boxing",
    discipline: "Kick Boxing",
    image: coachKickboxing,
    description: "Mohamed Lahcini combattant professionnel (13 V et 5D et entraineur de Kick-Boxing K1 depuis de nombreuses années, il c’est formé dans les plus grandes écoles du monde, il sera vous faire progresser pour atteindre vos objectifs, que vous soyez débutants ou professionnels. "
  }
];

const CoachsSection = () => {
  const [hoveredCoach, setHoveredCoach] = useState<number | null>(null);

  return (
    <section id="coachs" className="py-20 bg-apex-dark-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Nos Coachs</h2>
          <p className="text-lg md:text-xl text-apex-gray max-w-3xl mx-auto">
            Une équipe de professionnels passionnés, champions et experts dans leur domaine, 
            dédiés à votre progression et votre épanouissement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coaches.map((coach, index) => (
            <div
              key={index}
              className="coach-card"
              onMouseEnter={() => setHoveredCoach(index)}
              onMouseLeave={() => setHoveredCoach(null)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-apex-black via-apex-black/50 to-transparent transition-opacity duration-300 ${
                  hoveredCoach === index ? 'opacity-90' : 'opacity-70'
                }`}></div>

                {/* Red overlay effect on hover */}
                <div className={`absolute inset-0 bg-apex-red/20 transition-opacity duration-300 ${
                  hoveredCoach === index ? 'opacity-100' : 'opacity-0'
                }`}></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-apex-white mb-2">{coach.name}</h3>
                  <p className="text-apex-red font-semibold mb-2">{coach.discipline}</p>
                  <p className={`text-apex-gray text-sm transition-all duration-300 ${
                    hoveredCoach === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}>
                    {coach.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachsSection;