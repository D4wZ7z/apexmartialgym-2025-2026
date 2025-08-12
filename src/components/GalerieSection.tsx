import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import tatamis1 from '@/assets/tatamis-1.png';
import tatamis2 from '@/assets/tatamis-2.png';
import cageMMA from '@/assets/cage-mma.png';
import sacFrappe from '@/assets/sac-frappe.jpeg';
import espaceCardio from '@/assets/espace-cardio.png';

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: tatamis1,
    alt: "Tatamis de la salle",
    title: "Espace Tatamis Principal"
  },
  {
    src: tatamis2,
    alt: "Deuxième espace tatamis",
    title: "Espace Tatamis Secondaire"
  },
  {
    src: cageMMA,
    alt: "Espace cardio",
    title: "Espace Cardio & Musculation"
  },
  {
    src: sacFrappe,
    alt: "Sacs de frappe",
    title: "Zone Sacs de Frappe"
  },
  {
    src: espaceCardio,
    alt: "cageMMA",
    title: "cageMMA"
  }
];

const GalerieSection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="galerie" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Notre Salle</h2>
          <p className="text-lg md:text-xl text-apex-gray max-w-3xl mx-auto">
            Découvrez nos espaces d'entraînement modernes et parfaitement équipés pour votre pratique des arts martiaux.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gym-image relative group"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-apex-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-apex-white font-bold text-lg mb-2">{image.title}</h3>
                  <p className="text-apex-red">Cliquer pour agrandir</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-apex-black/95 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-6xl max-h-full">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-apex-white hover:text-apex-red transition-colors duration-300 z-10"
              >
                <X size={32} />
              </button>

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-apex-white hover:text-apex-red transition-colors duration-300 z-10"
              >
                <ChevronLeft size={48} />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-apex-white hover:text-apex-red transition-colors duration-300 z-10"
              >
                <ChevronRight size={48} />
              </button>

              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
              />

              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-apex-white text-xl font-bold">
                  {galleryImages[selectedImage].title}
                </h3>
                <p className="text-apex-gray">
                  {selectedImage + 1} / {galleryImages.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GalerieSection;