import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pantheon, categories } from './data/pantheonData';
import { grahas } from './data/grahas';
import CosmicBackground from './components/CosmicBackground';
import CosmicHierarchySection from './components/CosmicHierarchySection';
import HeroSection from './components/HeroSection';
import TrimurtiSection from './components/TrimurtiSection';
import TrideviSection from './components/TrideviSection';
import DashavataraSection from './components/DashavataraSection';
import VedicDeitiesSection from './components/VedicDeitiesSection';
import UniversalDeityModal from './components/UniversalDeityModal';
// Navagraha Components
import NavagrahaMobileCards from './components/NavagrahaMobileCards';
import NavagrahaDesktopMandala from './components/NavagrahaDesktopMandala';
import NavagrahaBottomSheet from './components/NavagrahaBottomSheet';
// Mobile Components
import TrimurtiSectionMobile from './components/TrimurtiSectionMobile';
import TrideviSectionSnap from './components/TrideviSectionSnap';
import DashavataraSnap from './components/DashavataraSnap';
import BottomNavigation from './components/BottomNavigation';

function App() {
  const [selectedDeity, setSelectedDeity] = useState(null);
  const [selectedGraha, setSelectedGraha] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeSection, setActiveSection] = useState('hero');

  // Section references for scroll navigation
  const heroRef = useRef(null);
  const navagrahaRef = useRef(null);
  const trimurtiRef = useRef(null);
  const trideviRef = useRef(null);
  const dashavataraRef = useRef(null);
  const deitiesRef = useRef(null);
  const philosophyRef = useRef(null);

  useEffect(() => {
    // Simulate loading time for dramatic effect
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Handle responsive breakpoint
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle bottom navigation clicks
  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    const refs = {
      hero: heroRef,
      trimurti: trimurtiRef,
      tridevi: trideviRef,
      avatars: dashavataraRef,
      deities: deitiesRef,
      navagraha: navagrahaRef,
      philosophy: philosophyRef,
    };

    if (refs[sectionId]?.current) {
      refs[sectionId].current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Close graha bottom sheet on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSelectedGraha(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="min-h-screen relative text-white">
      <CosmicBackground />

      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[100] bg-cosmic-black flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-24 h-24 mx-auto mb-8 rounded-full border-4 border-temple-gold border-t-transparent"
              />
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-cinzel font-bold text-temple-gold mb-4"
              >
                Navagraha
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-temple-silver italic"
              >
                Entering the Cosmic Temple...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 pt-8 pb-4 text-center"
      >
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-cinzel font-bold text-temple-gold mb-2"
          animate={{
            textShadow: [
              '0 0 20px rgba(255, 215, 0, 0.5)',
              '0 0 40px rgba(255, 215, 0, 0.8)',
              '0 0 20px rgba(255, 215, 0, 0.5)',
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Navagraha
        </motion.h1>
        <p className="text-lg md:text-xl text-temple-silver font-lato">
          The Cosmic Temple
        </p>
        <div className="mt-4 flex items-center justify-center gap-4">
          <motion.div 
            className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-temple-gold"
            animate={{ scaleX: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="w-2 h-2 rounded-full bg-temple-gold"
            animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.div 
                  className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-temple-gold"
                  animate={{ scaleX: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.header>

            {/* Hero Section */}
            <div ref={heroRef} id="hero">
              <HeroSection />
            </div>

            {/* DESKTOP: Trimurti Section - The Cosmic Trinity */}
            <div ref={trimurtiRef} id="trimurti" className="hidden md:block">
              <TrimurtiSection 
                trimurti={pantheon.trimurti} 
                onDeityClick={setSelectedDeity}
              />
            </div>

            {/* MOBILE: Trimurti Accordion Section */}
            <div className="md:hidden">
              <TrimurtiSectionMobile
                trimurti={pantheon.trimurti}
                onDeityClick={setSelectedDeity}
              />
            </div>

            {/* DESKTOP: Tridevi Section - The Divine Feminine */}
            <div ref={trideviRef} id="tridevi" className="hidden md:block">
        <TrideviSection 
          tridevi={pantheon.tridevi} 
          onDeityClick={setSelectedDeity}
        />
      </div>

      {/* MOBILE: Tridevi Snap Scroll Section */}
      <div className="md:hidden">
        <TrideviSectionSnap
          tridevi={pantheon.tridevi}
          onDeityClick={setSelectedDeity}
        />
      </div>

      {/* DESKTOP: Dashavatara Section - The Ten Incarnations */}
      <div ref={dashavataraRef} id="avatars" className="hidden md:block">
        <DashavataraSection 
          dashavatara={pantheon.dashavatara}
          onDeityClick={setSelectedDeity}
        />
      </div>

      {/* MOBILE: Dashavatara Snap Scroll Section */}
      <div className="md:hidden">
        <DashavataraSnap
          dashavatara={pantheon.dashavatara}
          onDeityClick={setSelectedDeity}
        />
      </div>

      {/* Vedic & Puranic Deities Section */}
      <div ref={deitiesRef} id="deities" className="pb-20 md:pb-12">
        <VedicDeitiesSection 
          deities={pantheon.deities}
          categories={categories}
          onDeityClick={setSelectedDeity}
        />
      </div>

      {/* NAVAGRAHA SECTION - The Nine Planets */}
      <motion.section
        ref={navagrahaRef}
        id="navagraha"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        className="relative z-10 py-12 md:py-20 px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-temple-gold mb-3">
            Navagraha
          </h2>
          <p className="text-base md:text-lg text-temple-silver max-w-2xl mx-auto mb-2">
            The Nine Cosmic Deities
          </p>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">
            Divine celestial forces governing the cosmic order and human destiny
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {isMobile ? (
            <NavagrahaMobileCards
              grahas={grahas}
              onCardClick={setSelectedGraha}
            />
          ) : (
            <NavagrahaDesktopMandala
              grahas={grahas}
              onPlanetClick={setSelectedGraha}
            />
          )}
        </div>
      </motion.section>

      {/* Philosophy / Brahman Context */}
      <motion.div
        ref={philosophyRef}
        id="philosophy"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <CosmicHierarchySection />
      </motion.div>

      {/* Navagraha Bottom Sheet (Mobile Drawer) */}
      <NavagrahaBottomSheet
        graha={selectedGraha}
        isOpen={!!selectedGraha}
        onClose={() => setSelectedGraha(null)}
      />

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10 text-center py-12 px-4 border-t border-temple-gold border-opacity-20"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-6xl mb-6"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            🕉️
          </motion.div>
          <h3 className="text-2xl font-cinzel font-bold text-temple-gold mb-4">
            Sanātana Dharma
          </h3>
          <p className="text-temple-silver mb-2">
            The Eternal Law • The Oldest Religion in the World
          </p>
          <p className="text-sm text-gray-400 mb-8">
            A digital journey through the cosmic hierarchy of Hindu deities
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-temple-gold" />
            <div className="w-2 h-2 rounded-full bg-temple-gold" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-temple-gold" />
          </div>

          <p className="text-xs text-gray-500">
            Created with React, Tailwind CSS & Framer Motion
          </p>
          <p className="text-xs text-gray-600 mt-2">
            © 2026 Digital Museum of Hinduism
          </p>
        </div>
      </motion.footer>

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <BottomNavigation 
        onNavigate={handleNavigation}
        activeSection={activeSection}
      />

      {/* Universal Deity Modal */}
      {selectedDeity && (
        <UniversalDeityModal
          deity={selectedDeity}
          onClose={() => setSelectedDeity(null)}
        />
      )}
    </div>
  );
}

export default App;
