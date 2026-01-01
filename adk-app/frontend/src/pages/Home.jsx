import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { ArrowRight, Shield, Code, Server, Database, Globe, Lock } from "lucide-react";

// Expertise Slideshow Component
const ExpertiseSlideshow = () => {
  const [currentExpertise, setCurrentExpertise] = useState(0);

  const expertiseData = [
    {
      image: "/expertise-cybersecurity.png",
      title: "Cybersécurité",
      description: "Audits, tests d'intrusion et sécurisation de vos infrastructures critiques contre les menaces modernes.",
      link: "/services/security",
      icon: Shield
    },
    {
      image: "/expertise-web-dev.png",
      title: "Développement Web",
      description: "Applications web et mobiles sur mesure, performantes et évolutives pour répondre à vos besoins métier.",
      link: "/services/development",
      icon: Code
    },
    {
      image: "/expertise-rgpd.png",
      title: "Conformité RGPD",
      description: "Accompagnement complet pour la mise en conformité réglementaire et la protection des données.",
      link: "/services/compliance",
      icon: Lock
    },
    {
      image: "/expertise-cloud.png",
      title: "Infrastructure & Cloud",
      description: "Architecture, déploiement et maintenance de solutions cloud robustes et sécurisées.",
      link: "/services/infrastructure",
      icon: Server
    },
    {
      image: "/expertise-data-science.png",
      title: "Data Science",
      description: "Valorisation de vos données par l'intelligence artificielle et l'analyse prédictive.",
      link: "/services/data",
      icon: Database
    },
    {
      image: "/expertise-digital.png",
      title: "Transformation Digitale",
      description: "Stratégie et pilotage de votre transition vers le numérique.",
      link: "/services/digital",
      icon: Globe
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentExpertise((prev) => (prev + 1) % expertiseData.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(timer);
  }, [expertiseData.length]);

  const CurrentIcon = expertiseData[currentExpertise].icon;

  return (
    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
      {/* Background Images with Fade Effect */}
      {expertiseData.map((expertise, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentExpertise ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10" />
          <img 
            src={expertise.image} 
            alt={expertise.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <div className="transition-all duration-700">
              {/* Icon */}
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-6 animate-pulse">
                <CurrentIcon className="h-10 w-10 text-white" />
              </div>
              
              {/* Title */}
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 font-heading">
                {expertiseData[currentExpertise].title}
              </h3>
              
              {/* Description */}
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                {expertiseData[currentExpertise].description}
              </p>
              
              {/* CTA Button */}
              <Link
                to={expertiseData[currentExpertise].link}
                className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                En savoir plus
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
        {expertiseData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentExpertise(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentExpertise ? 'w-12 bg-blue-600' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to expertise ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  
  // Refs for scroll animations
  const introRef = useRef(null);
  const servicesRef = useRef(null);
  const projectsRef = useRef(null);
  const ctaRef = useRef(null);

  const slides = [
    {
      image: "/hero-data.png",
      title: "Data Science & Intelligence Artificielle",
      description: "Transformez vos données en insights stratégiques grâce à l'IA et l'analyse prédictive avancée."
    },
    {
      image: "/hero-dev.png",
      title: "Développement d'Applications",
      description: "Créez des solutions web et mobiles performantes avec les technologies les plus modernes."
    },
    {
      image: "/hero-security.png",
      title: "Cybersécurité & Protection",
      description: "Sécurisez votre infrastructure numérique contre les menaces avec nos experts en cybersécurité."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [slides.length]);

  // Scroll animation observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set([...prev, entry.target.dataset.section]));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const refs = [introRef, servicesRef, projectsRef, ctaRef];
    refs.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  return (
    <div className="flex flex-col flex-grow">
      <SEO 
        title="Sécurité Numérique et Conformité | ADK Presenter" 
        description="Experts en Cybersécurité, Conformité et Développement d'Applications. Solutions numériques de pointe pour votre entreprise."
      />
      
      {/* Hero Section with Carousel */}
      <div className="relative bg-[#1a1a1a] text-white overflow-hidden h-[600px] md:h-[700px]">
        {/* Carousel Images */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          </div>
        ))}
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl">
            <div className="transition-all duration-700">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight mb-6">
                {slides[currentSlide].title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light">
                {slides[currentSlide].description}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded text-white bg-blue-600 hover:bg-blue-700 transition-colors md:text-lg"
              >
                Nos Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded text-white hover:bg-white hover:text-blue-900 transition-colors md:text-lg"
              >
                Contactez-nous
              </Link>
            </div>

            {/* Carousel Indicators */}
            <div className="flex gap-2 mt-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Intro Section */}
      <div 
        ref={introRef}
        data-section="intro"
        className={`py-20 bg-white transition-all duration-1000 ${
          visibleSections.has('intro') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">
            Une équipe d'experts passionnés
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
             Nous combinons expertise technique et approche stratégique pour délivrer des solutions qui protègent vos actifs et propulsent votre croissance. De la cybersécurité au développement sur mesure, nous sommes votre partenaire de confiance.
          </p>
        </div>
      </div>

      {/* Notre Expertise - Animated Slideshow */}
      <div 
        ref={servicesRef}
        data-section="services"
        className={`py-20 bg-white transition-all duration-1000 delay-200 ${
          visibleSections.has('services') 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 -translate-x-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 font-heading">Notre Expertise</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
              Des analyses de données pertinentes aux solutions logicielles robustes, nous fournissons des services complets pour propulser votre entreprise.
            </p>
          </div>
          
          <ExpertiseSlideshow />
        </div>
      </div>

      {/* Recent Projects Section */}
      <div 
        ref={projectsRef}
        data-section="projects"
        className={`py-20 bg-white transition-all duration-1000 delay-300 ${
          visibleSections.has('projects') 
            ? 'opacity-100 scale-100' 
            : 'opacity-0 scale-95'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 font-heading mb-4">Nos Réalisations</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez quelques-uns de nos projets récents et notre expertise en action.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="h-20 w-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Audit de Sécurité</h3>
                <p className="text-gray-600 mb-4">
                  Audit complet de cybersécurité pour une entreprise du secteur financier avec tests d'intrusion et recommandations.
                </p>
                <Link to="/portfolio" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                  Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Code className="h-20 w-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Application Web</h3>
                <p className="text-gray-600 mb-4">
                  Développement d'une plateforme SaaS complète avec architecture microservices et interface moderne.
                </p>
                <Link to="/portfolio" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                  Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-green-500 to-teal-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Database className="h-20 w-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Data Analytics</h3>
                <p className="text-gray-600 mb-4">
                  Mise en place d'une solution d'analyse prédictive et de visualisation de données pour optimiser les performances.
                </p>
                <Link to="/portfolio" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                  Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-orange-500 to-red-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Server className="h-20 w-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Infrastructure Cloud</h3>
                <p className="text-gray-600 mb-4">
                  Migration et optimisation d'infrastructure vers le cloud avec haute disponibilité et sécurité renforcée.
                </p>
                <Link to="/portfolio" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                  Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Project 5 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-pink-500 to-rose-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Lock className="h-20 w-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Conformité RGPD</h3>
                <p className="text-gray-600 mb-4">
                  Accompagnement complet pour la mise en conformité RGPD d'une entreprise de e-commerce.
                </p>
                <Link to="/portfolio" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                  Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Project 6 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-cyan-500 to-blue-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe className="h-20 w-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Transformation Digitale</h3>
                <p className="text-gray-600 mb-4">
                  Stratégie et pilotage de la transformation numérique d'une PME avec formation des équipes.
                </p>
                <Link to="/portfolio" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                  Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center px-8 py-3 border-2 border-blue-600 text-base font-medium rounded text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
            >
              Voir tous nos projets
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Projects/CTA Section */}
      <div 
        ref={ctaRef}
        data-section="cta"
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 delay-500 ${
          visibleSections.has('cta') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-blue-900 rounded-2xl shadow-xl overflow-hidden md:flex">
            <div className="md:w-1/2 p-12 flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-white mb-6 font-heading">
                Prêt à sécuriser votre avenir numérique ?
              </h3>
              <p className="text-blue-100 mb-8 text-lg">
                Discutons de vos projets et voyons comment nous pouvons vous aider à atteindre vos objectifs avec sécurité et efficacité.
              </p>
              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded text-blue-900 bg-white hover:bg-gray-100 transition-colors"
                >
                  Démarrer un projet
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 bg-blue-800 relative min-h-[300px]">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-900 opacity-80"></div>
               <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <Shield size={200} className="text-white" />
               </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
