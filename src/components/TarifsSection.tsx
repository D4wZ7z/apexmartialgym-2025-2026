import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Tarif {
  discipline: string;
  price: string;
  category: string;
  features: string[];
  popular?: boolean;
}

const tarifs: Tarif[] = [
  {
    discipline: "MMA",
    price: "720€",
    category: "Adulte",
    features: ["Accès illimité", "Tous les cours MMA", "Sparring encadré", "Préparation physique"],
    popular: true
  },
  {
    discipline: "MMA",
    price: "540€",
    category: "Adolescent",
    features: ["Accès illimité", "Cours adaptés", "Encadrement spécialisé", "Progression personnalisée"]
  },
  {
    discipline: "Grappling",
    price: "480€",
    category: "Adulte", 
    features: ["Accès illimité", "Techniques au sol", "Soumissions", "Compétition"]
  },
  {
    discipline: "Grappling",
    price: "380€",
    category: "Adolescent",
    features: ["Accès illimité", "Apprentissage progressif", "Encadrement adapté", "Technique pure"]
  },
  {
    discipline: "Kick Boxing",
    price: "420€",
    category: "Adulte",
    features: ["Accès illimité", "Techniques de frappe", "Cardio intensif", "Défense personnelle"]
  },
  {
    discipline: "Kick Boxing",
    price: "380€",
    category: "Adolescent",
    features: ["Accès illimité", "Apprentissage sécurisé", "Confiance en soi", "Condition physique"]
  },
  {
    discipline: "JJB",
    price: "480€",
    category: "Adulte",
    features: ["Accès illimité", "Art martial traditionnel", "Technique raffinée", "Philosophie martiale"]
  },
  {
    discipline: "JJB",
    price: "380€",
    category: "Adolescent",
    features: ["Accès illimité", "Respect et discipline", "Progression par ceintures", "Esprit martial"]
  }
];

const TarifsSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="tarifs" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Nos Tarifs</h2>
          <p className="text-lg md:text-xl text-apex-gray max-w-3xl mx-auto">
            Des tarifs transparents pour un accès illimité à nos disciplines. 
            Investissez dans votre progression avec nos formules annuelles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tarifs.map((tarif, index) => (
            <div
              key={index}
              className={`pricing-card relative ${tarif.popular ? 'ring-2 ring-apex-red' : ''}`}
            >
              {tarif.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-red text-apex-white px-4 py-2 rounded-full text-sm font-bold">
                    POPULAIRE
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-apex-white mb-2">{tarif.discipline}</h3>
                <p className="text-apex-red font-semibold mb-4">{tarif.category}</p>
                <div className="text-4xl font-black text-apex-white mb-2">{tarif.price}</div>
                <p className="text-apex-gray">par an</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tarif.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-apex-gray">
                    <Check className="w-5 h-5 text-apex-red mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full ${tarif.popular ? 'hero-button' : 'bg-apex-dark-gray text-apex-white border border-apex-red hover:bg-gradient-red'} transition-all duration-300`}
                onClick={scrollToContact}
              >
                Commencer
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-apex-gray mb-6">
            Tous nos tarifs incluent l'accès illimité aux cours de la discipline choisie et l'accès aux vestiaires.
          </p>
          <Button className="hero-button text-lg px-8 py-4" onClick={scrollToContact}>
            Réserver votre essai gratuit
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TarifsSection;