import React, { useState } from 'react';
import { X } from 'lucide-react';

interface Planning {
  title: string;
  image: string;
  category: string;
}

const plannings: Planning[] = [
  {
    title: "MMA Adulte",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-MMA-ADULTES-1024x439.jpg",
    category: "Adulte"
  },
  {
    title: "MMA Adolescent",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-MMA-ADOS-1024x462.jpg",
    category: "Adolescent"
  },
  {
    title: "JJB Adulte",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-jjb-adulte-1024x234.jpg",
    category: "Adulte"
  },
  {
    title: "JJB Enfant (Le Revest des Eaux)",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-jjb-ENFANT-1024x234.jpg",
    category: "Enfant"
  },
  {
    title: "Grappling Adulte",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-jjb-adulte-1024x234.jpg",
    category: "Adulte"
  },
  {
    title: "Grappling Adolescent",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-jjb-adOS-1024x234.jpg",
    category: "Adolescent"
  },
  {
    title: "Kick Boxing Adulte",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-KICK-1024x273.jpg",
    category: "Adulte"
  },
  {
    title: "Kick Boxing Adolescent",
    image: "https://www.apexmartialgym.fr/wp-content/uploads/2025/08/PLANNING-KICK-ADOS-1024x300.jpg",
    category: "Adolescent"
  }
];

const PlanningSection = () => {
  const [selectedPlanning, setSelectedPlanning] = useState<Planning | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const categories = ['Tous', 'Adulte', 'Adolescent', 'Enfant'];

  const filteredPlannings = selectedCategory === 'Tous' 
    ? plannings 
    : plannings.filter(planning => planning.category === selectedCategory);

  const openModal = (planning: Planning) => {
    setSelectedPlanning(planning);
  };

  const closeModal = () => {
    setSelectedPlanning(null);
  };

  return (
    <section id="planning" className="py-20 bg-apex-dark-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Planning des Cours</h2>
          <p className="text-lg md:text-xl text-apex-gray max-w-3xl mx-auto mb-8">
            Consultez les horaires de tous nos cours. Cliquez sur un planning pour l'afficher en grand.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-red text-apex-white shadow-glow'
                    : 'bg-apex-dark-gray border border-apex-red text-apex-red hover:bg-apex-red hover:text-apex-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlannings.map((planning, index) => (
            <div
              key={index}
              className="bg-gradient-card rounded-lg overflow-hidden shadow-card hover:shadow-glow transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={() => openModal(planning)}
            >
              <div className="relative">
                <img
                  src={planning.image}
                  alt={planning.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-apex-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-apex-white font-bold text-lg mb-1">{planning.title}</h3>
                  <span className="inline-block bg-apex-red text-apex-white px-3 py-1 rounded-full text-sm font-medium">
                    {planning.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-apex-gray text-center">Cliquer pour agrandir</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedPlanning && (
          <div className="fixed inset-0 bg-apex-black/95 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-5xl max-h-full">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-apex-white hover:text-apex-red transition-colors duration-300 z-10 bg-apex-black/50 rounded-full p-2"
              >
                <X size={24} />
              </button>

              <div className="bg-apex-dark-gray rounded-lg overflow-hidden shadow-glow">
                <div className="p-6 border-b border-apex-red/20">
                  <h3 className="text-2xl font-bold text-apex-white text-center">
                    {selectedPlanning.title}
                  </h3>
                </div>
                <img
                  src={selectedPlanning.image}
                  alt={selectedPlanning.title}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlanningSection;