import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message envoyé !",
      description: "Nous vous recontacterons très prochainement.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="py-20 bg-apex-dark-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Contact</h2>
          <p className="text-lg md:text-xl text-apex-gray max-w-3xl mx-auto">
            Prêt à commencer votre transformation ? Contactez-nous pour réserver votre essai gratuit 
            ou pour toute question sur nos disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-card p-8 rounded-lg shadow-card">
            <h3 className="text-2xl font-bold text-apex-white mb-6">Réserver un essai gratuit</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-apex-white font-medium mb-2">
                  Nom complet
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-apex-black border-apex-red/30 text-apex-white placeholder:text-apex-gray focus:border-apex-red"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-apex-white font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-apex-black border-apex-red/30 text-apex-white placeholder:text-apex-gray focus:border-apex-red"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-apex-white font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-apex-black border-apex-red/30 text-apex-white placeholder:text-apex-gray focus:border-apex-red resize-none"
                  placeholder="Parlez-nous de vos objectifs, votre expérience, la discipline qui vous intéresse..."
                />
              </div>

              <Button type="submit" className="w-full hero-button">
                <Send className="w-5 h-5 mr-2" />
                Envoyer le message
              </Button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-gradient-card p-8 rounded-lg shadow-card">
              <h3 className="text-2xl font-bold text-apex-white mb-6">Informations</h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-apex-red mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-apex-white font-semibold">Adresse</h4>
                    <p className="text-apex-gray">
                      Apex Martial Gym<br />
                      Toulon, Var (83)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-apex-red mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-apex-white font-semibold">Téléphone</h4>
                    <p className="text-apex-gray">À venir</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-apex-red mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-apex-white font-semibold">Email</h4>
                    <p className="text-apex-gray">contact@apexmartialgym.fr</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 pt-6 border-t border-apex-red/20">
                <h4 className="text-apex-white font-semibold mb-4">Suivez-nous</h4>
                <div className="flex space-x-4">
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-gradient-red rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300 transform hover:scale-110"
                  >
                    <Instagram className="w-6 h-6 text-apex-white" />
                  </a>
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-gradient-red rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300 transform hover:scale-110"
                  >
                    <Facebook className="w-6 h-6 text-apex-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-gradient-card p-8 rounded-lg shadow-card">
              <h3 className="text-2xl font-bold text-apex-white mb-6">Localisation</h3>
              <div className="aspect-video bg-apex-black rounded-lg flex items-center justify-center">
                <p className="text-apex-gray text-center">
                  Carte Google Maps<br />
                  (À intégrer avec l'adresse exacte)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;