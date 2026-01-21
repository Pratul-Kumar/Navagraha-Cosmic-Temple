import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  {
    id: 'intro',
    title: 'Architecture of the Hindu Cosmos',
    summary:
      'Reconciling Nirguna Brahman with human experience through layered manifestations—Trimurti, Tridevi, and the Navagraha.',
    body:
      'Hindu theology bridges the formless Absolute (Nirguna Brahman) with the tangible world via a hierarchy of manifestations. The universe cycles through projection (Srishti), maintenance (Sthiti), and dissolution (Laya), personified by the Trimurti. Their energies, the Tridevi, animate those functions. The Navagraha administer karma at the individual level, seizing beings through time and space. This layered system integrates scripture, myth, and ritual into a unified cosmology.'
  },
  {
    id: 'trimurti',
    title: 'Trimurti — The Triad of Cosmic Agency',
    summary:
      'Brahma (creation), Vishnu (preservation), Shiva (transformation) as cyclical, not linear, phases.',
    body:
      'Brahma (Rajo Guna) engineers creation—born from Vishnu’s navel lotus, the Jyotirlinga light, or the Hiranyagarbha. His four heads encode the Vedas and four directions; the severed fifth warns against intellectual pride. Vishnu (Sattva) sustains from Vaikuntha, reclining on Ananta in Yog Nidra, entering the world via Avatars. The Dashavatara mirror evolving consciousness: from Matsya (aquatic preservation of knowledge) through Kurma, Varaha, Narasimha, Vamana, Parashurama, Rama, Krishna, Buddha, to the future Kalki. Shiva (Tamas/Transcendence) dissolves forms to renew spirit: Rudra evolved into Shiva; the Linga symbolizes formless potential; Nataraja’s dance expresses creation, preservation, destruction, concealment, and grace. His third eye incinerates illusion; Nilakantha contains poison without projecting it.'
  },
  {
    id: 'tridevi',
    title: 'Tridevi — The Vectors of Shakti',
    summary:
      'Saraswati (wisdom), Lakshmi (prosperity), Parvati (power) energize the Trimurti.',
    body:
      'Saraswati—once a river, now the river of speech and inspiration. White-clad, veena in hand, she rides the swan of discernment, elevating Brahma’s creative intent. Lakshmi—emerges from Samudra Manthan; chooses Vishnu, teaching wealth must align with dharma. Her Ashta Lakshmi aspects span spiritual, material, agricultural, royal, progeny, courage, knowledge, and victory. Parvati—reincarnated Sati; her body formed the Shakti Peethas. As Durga she defeats Mahishasura; as Kali she is raw time and liberation, showing that consciousness (Shiva) is inert without energy (Shakti).' 
  },
  {
    id: 'navagraha',
    title: 'Navagraha — Administrators of Karma',
    summary:
      'Nine planetary deities that deliver prarabdha karma; geocentric for astrological function.',
    body:
      'Surya (soul, authority), Chandra (mind, emotion), Mangala (energy, war), Budha (intellect, speech), Brihaspati (wisdom, fortune), Shukra (luxury, relationships), Shani (karma, discipline), Rahu (obsession, innovation), Ketu (moksha, detachment). Each has a ruling day, color, gemstone, and mythic origin (e.g., Rahu/Ketu from the Amrita beheading). Hierarchically, planets report to higher deities (Adhi/Pratyadhi Devata), so remedies appeal upward (e.g., vitality issues → Shiva for Surya). Vishnu’s avatars map to planets, further binding the systems. Ritual tech: mantras (seed sounds), gemstones (amplifiers), yantras (geometric fields) to tune to each graha’s frequency.'
  }
];

const CosmicHierarchySection = () => {
  const [openId, setOpenId] = useState('intro');

  return (
    <section
      id="cosmic-hierarchy"
      className="relative z-10 py-12 md:py-16 px-4 max-w-5xl mx-auto"
    >
      <div className="text-center mb-8 md:mb-10">
        <h3 className="text-3xl md:text-4xl font-cinzel font-bold text-temple-gold mb-3">
          Cosmic Hierarchy
        </h3>
        <p className="text-base md:text-lg text-temple-silver max-w-3xl mx-auto">
          From Brahman to Trimurti, Tridevi, and the Navagraha—the layered architecture of Hindu cosmology.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section, idx) => {
          const isOpen = openId === section.id;
          return (
            <motion.div
              key={section.id}
              layout
              className={`rounded-2xl border backdrop-blur-xl bg-black/30 border-temple-gold/20 overflow-hidden`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : section.id)}
                className="w-full text-left px-5 py-4 flex items-start gap-3 focus:outline-none"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm uppercase tracking-[0.3em] text-temple-gold/70 mb-1">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h4 className="text-xl md:text-2xl font-cinzel font-bold text-temple-gold mb-1">
                    {section.title}
                  </h4>
                  <p className="text-sm text-temple-silver line-clamp-2">
                    {section.summary}
                  </p>
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  className="text-temple-gold text-xl flex-shrink-0"
                  aria-hidden
                >
                  ▼
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 pb-5 text-sm md:text-base text-gray-200 leading-relaxed"
                  >
                    {section.body}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default CosmicHierarchySection;
