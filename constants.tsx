import React from 'react';
import { Leaf, Droplets, Sparkles, Music, BookOpen, Video, ArrowRight, Star, Heart } from 'lucide-react';

export const IMAGES = {
  logo: "https://i.imgur.com/exampleLogo.png", 
  heroBg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop", 
  story: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=2070&auto=format&fit=crop", 
  philosophy: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop",
  opportunity: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2064&auto=format&fit=crop", 
  textureSand: "https://images.unsplash.com/photo-1596436536069-425cb511132b?q=80&w=2070&auto=format&fit=crop", 
  contact: "https://images.unsplash.com/photo-1606103920295-9a091573f160?q=80&w=2000&auto=format&fit=crop", 
};

export const TEXT_CONTENT = {
  hero: {
    title: "Analía Castro",
    subtitle: "Bienestar • Conciencia • Propósito",
    intro: "Creo que cada persona nace con una semilla de propósito que espera ser reconocida.",
    cta: "Descubrir el Universo"
  },
  story: {
    title: "Mi Camino",
    subtitle: "Orígenes",
    section1: {
      heading: "La Transformación",
      text: "Durante gran parte de mi vida hice lo que el mundo esperaba de mí. Cumplí roles y mandatos, pero en el silencio de mi interior sabía que mi alma pedía algo más. Hubo un momento en el que comprendí que no se trataba de hacer más, sino de ser más presente."
    },
    section2: {
      heading: "Nueva Economía",
      text: "Descubrí que podía cuidar a otros mientras construía mi propia libertad. Me vinculé con una plataforma global que me permitió unir servicio y desarrollo personal con independencia económica."
    },
    quote: "Tu vida puede ser distinta si elegís transitarla con conciencia."
  },
  opportunity: {
    title: "Una Oportunidad",
    subtitle: "Diseña tu vida",
    description: "Trabajo con una plataforma internacional presente en +50 países. No es un negocio tradicional. Es un camino de crecimiento personal mientras construís tu independencia económica.",
    features: [
      "Trabajar desde tu esencia",
      "Impactar positivamente",
      "Libertad de tiempo",
      "Comunidad global"
    ]
  },
  curated: {
    title: "Curaduría",
    intro: "No recomiendo por moda. Recomiendo desde mi experiencia, mi criterio y mi coherencia.",
    items: [
      {
        category: "Nutrición Consciente",
        text: "Creo en una nutrición que sostiene la vida a nivel celular. Apoyo para tu energía, vitalidad y equilibrio interno.",
        icon: <Leaf className="w-6 h-6" />
      },
      {
        category: "Cuidado de la Piel",
        text: "Tu piel es un espejo de tu interior. Rutinas de alta calidad que honran tu biología y tu belleza natural.",
        icon: <Sparkles className="w-6 h-6" />
      },
      {
        category: "Agua Hidrogenada",
        text: "El agua es la base de la vida. Elevar la calidad de tu hidratación es un ritual diario de autocuidado.",
        icon: <Droplets className="w-6 h-6" />
      }
    ]
  },
  inspiration: {
    title: "Mundo Sonoro & Visual",
    items: [
      { label: "Música para meditar", icon: <Music /> },
      { label: "Lectura consciente", icon: <BookOpen /> },
      { label: "Cine que despierta", icon: <Video /> },
      { label: "Herramientas digitales", icon: <Star /> }
    ]
  },
  contact: {
    title: "Hablemos",
    text: "Si sentís el llamado a vivir con mayor profundidad, coherencia y libertad, este espacio es para vos.",
    email: "hola@analiacastro.com",
    cta: "Iniciar conversación en WhatsApp"
  }
};