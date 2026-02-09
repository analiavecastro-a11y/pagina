import React from 'react';
import { Leaf, Droplets, Sparkles, Music, BookOpen, Video, ArrowRight, Star, Heart } from 'lucide-react';

export const IMAGES = {
  logo: "/images/logo.png", 
  heroBg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop", 
  story: "/images/analia-castro.png", 
  philosophy: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop",
  opportunity: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2064&auto=format&fit=crop", 
  textureSand: "https://images.unsplash.com/photo-1596436536069-425cb511132b?q=80&w=2070&auto=format&fit=crop", 
  contact: "https://images.unsplash.com/photo-1606103920295-9a091573f160?q=80&w=2000&auto=format&fit=crop", 
};

export const TEXT_CONTENT = {
  hero: {
    title: "Analía Castro",
    subtitle: "Bienestar · Liderazgo · Expansión",
    intro: "No se trata solo de verse bien. Se trata de sentirse viva, segura y capaz de crear algo propio.",
    cta: "Empezá tu camino"
  },
  story: {
    title: "Mi Camino",
    subtitle: "Orígenes",
    section1: {
      heading: "La Transformación",
      text: "Todo lo que viví me trajo hasta acá.\nDurante años caminé los senderos que la vida me fue mostrando.\nAsumí roles, tomé decisiones, atravesé procesos que hoy abrazo con gratitud.\nCada experiencia me formó, me fortaleció\ny me enseñó a escucharme.\nNo fue ruptura.\nFue evolución.\nUn camino de consciencia que me permitió habitarme con más presencia."
    },
    section2: {
      heading: "Nueva Economía",
      text: "Elegí crear desde otro lugar.\n\nHubo un momento en el que entendí algo simple:\nNo tenía que elegir entre dar y crecer.\nPodía acompañar a otros, cuidar, aprender y al mismo tiempo construir algo propio.\nUn camino que respetara mis tiempos, mi energía y la vida que quería sostener.\nLibertad para decidir.\nPresencia para vivir.\nCoherencia para crear."
    },
    quote: "Siempre se puede elegir distinto, cuando una empieza a escucharse de verdad."
  },
  opportunity: {
    title: "Un camino posible",
    subtitle: "Diseña tu vida",
    description: "Formo parte de una plataforma internacional con presencia en distintos países del mundo.\nNo se trata de un negocio tradicional, sino de una forma diferente de crear:\ncrecer a nivel personal mientras construís tu autonomía económica,\nsin dejar de lado quién sos ni la vida que querés habitar.",
    features: [
      "Crear desde tu esencia",
      "Acompañar y generar impacto real",
      "Elegir cómo y cuándo trabajar",
      "Ser parte de una comunidad global"
    ]
  },
  pillars: {
    company: {
      title: "La compañía",
      text: "Nuestro socio corporativo es de Estados Unidos con 40 años de experiencia y presencia en más de 50 países alrededor del mundo."
    },
    trends: {
      title: "Tendencias",
      text: "Nos enfocamos en las tendencias más disruptivas: Wellness, Genética & ADN, Inteligencia Artificial, Redes Sociales y Economía Colaborativa, para ofrecerte lo mejor de la Era Digital."
    },
    science: {
      title: "Ciencia y Productos",
      text: "Trabajamos de la mano con laboratorios líderes en epigenética y ADN, apoyados por científicos con tecnología de vanguardia y patentes propias."
    },
    earnings: {
      title: "Plan de ganancias",
      items: [
        "Generando comisiones por cada venta realizada a través de tus recomendaciones.",
        "Creando equipos de emprendedores, ayudándolos a abrir sus tiendas online.",
        "Formando franquicias digitales, liderando equipos globales."
      ]
    },
    timing: {
      title: "Timing",
      text: "Sin riesgos, sin temporadas bajas y con crecimiento ilimitado, aprovechando nuevas tendencias. Solo el 15% de quienes lean esto tendrán la visión para aprovecharla. Si eres uno de ellos, no pierdas tiempo, porque esta oportunidad avanzará con o sin vos."
    }
  },
  faq: {
    items: [
      {
        question: "¿Cuánto voy a ganar?",
        answer: "Tu liderazgo será clave para el crecimiento de tus socios, y mientras más personas ayudes a crecer, mayores serán tus comisiones. Los ingresos mensuales varían entre 600 y 30.000 dólares, dependiendo del rango y crecimiento de tu negocio."
      },
      {
        question: "¿Costo de membresía?",
        answer: "El registro en nuestra plataforma es completamente gratuito, sin paquete de inicio, sin costos ni membresías, y te otorga acceso a una tienda online disponible en más de 50 países."
      },
      {
        question: "¿Cómo vender?",
        answer: "¿Te gusta un producto? Compartilo con tus amigos. ¿Les gusta? Les enviás un enlace para que compren un producto. ¿Lo compran? La compañía se los envía y vos recibís una comisión."
      },
      {
        question: "¿Preciso crear equipos?",
        answer: "No es necesario formar equipo. Construirlo es una de las mejores partes de este negocio, pero no hay ningún requisito para hacerlo."
      },
      {
        question: "¿Qué requisitos o quiénes califican?",
        answer: "Ser: Optimista, Responsable, Proactivo, Automotivable. Que te guste: Trabajar duro, en equipo y por objetivos. Dejarse enseñar. Estar activo en redes sociales. Conocer gente nueva y viajar por el mundo."
      }
    ]
  },
  curated: {
    title: "Los preferidos de Siempre",
    intro: "No recomiendo por tendencia ni por impulso.\nComparto solo aquello que forma parte de mi vida,\nlo que elijo, uso y sostengo con coherencia.",
    items: [
      {
        category: "Suplementación & bienestar",
        text: "Creo en acompañar al cuerpo desde lo esencial.\nSuplementar de manera consciente es una forma de sostener una vida activa,\ncuidar la energía diaria y favorecer el equilibrio que se siente, no solo se mide.\nPequeñas decisiones que, con el tiempo, hacen una gran diferencia.",
        icon: <Leaf className="w-6 h-6" />
      },
      {
        category: "Cuidado de la Piel",
        text: "La piel habla de lo que pasa dentro.\nElijo rutinas simples y de alta calidad que respetan la biología y realzan la belleza natural, sin forzarla.",
        icon: <Sparkles className="w-6 h-6" />
      },
      {
        category: "Agua Hidrogenada",
        text: "El agua es origen y sostén. Elevar la calidad de la hidratación se vuelve un ritual cotidiano, un gesto pequeño de autocuidado consciente.",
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
    cta: "Hablemos por WhatsApp"
  }
};
