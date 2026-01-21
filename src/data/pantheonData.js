// Complete Pantheon Data Structure
export const pantheon = {
  trimurti: [
    {
      id: 1,
      name: "Brahma",
      title: "The Creator",
      desc: "The first of the Trimurti, born from the cosmic lotus. He is the father of the Vedas and the architect of the universe.",
      abode: "Satyaloka",
      consort: "Saraswati",
      color: "text-pink-300",
      bgGradient: "from-pink-900/20 via-pink-800/10 to-transparent",
      glowColor: "rgba(236, 72, 153, 0.6)",
      symbol: "🪷",
      element: "Ether"
    },
    {
      id: 2,
      name: "Vishnu",
      title: "The Preserver",
      desc: "The restorer of Dharma. He reclines on the serpent Shesha and incarnates to protect the universe from chaos.",
      abode: "Vaikuntha",
      consort: "Lakshmi",
      color: "text-blue-300",
      bgGradient: "from-blue-900/20 via-blue-800/10 to-transparent",
      glowColor: "rgba(59, 130, 246, 0.6)",
      symbol: "🐚",
      element: "Water"
    },
    {
      id: 3,
      name: "Shiva",
      title: "The Destroyer",
      desc: "The Supreme Ascetic and Lord of Time (Mahakala). He consumes the cosmic poison and dances the Tandava.",
      abode: "Kailasha",
      consort: "Parvati",
      color: "text-purple-300",
      bgGradient: "from-purple-900/20 via-purple-800/10 to-transparent",
      glowColor: "rgba(168, 85, 247, 0.6)",
      symbol: "🔱",
      element: "Fire"
    }
  ],
  
  tridevi: [
    {
      id: 1,
      name: "Saraswati",
      title: "Goddess of Wisdom",
      desc: "Patroness of music, art, and speech. She resides within all poetry and writing.",
      icon: "🦢",
      color: "text-white",
      bgColor: "from-white/10 to-blue-50/5",
      glowColor: "rgba(255, 255, 255, 0.4)"
    },
    {
      id: 2,
      name: "Lakshmi",
      title: "Goddess of Wealth",
      desc: "Born from the churning ocean (Samudra Manthana). She bestows material and spiritual fortune.",
      icon: "🪷",
      color: "text-yellow-200",
      bgColor: "from-yellow-200/10 to-pink-200/5",
      glowColor: "rgba(255, 215, 0, 0.4)"
    },
    {
      id: 3,
      name: "Parvati",
      title: "Goddess of Power",
      desc: "The divine Shakti. She manifests as the benevolent mother and the fierce warrior Durga.",
      icon: "🦁",
      color: "text-orange-300",
      bgColor: "from-orange-300/10 to-red-300/5",
      glowColor: "rgba(251, 146, 60, 0.4)"
    }
  ],

  dashavatara: [
    { id: 1, name: "Matsya", form: "The Fish", desc: "Saved the Vedas from the great deluge", icon: "🐟", color: "text-cyan-400" },
    { id: 2, name: "Kurma", form: "The Tortoise", desc: "Supported Mount Mandara during Samudra Manthana", icon: "🐢", color: "text-green-400" },
    { id: 3, name: "Varaha", form: "The Boar", desc: "Rescued Earth from the demon Hiranyaksha", icon: "🐗", color: "text-amber-600" },
    { id: 4, name: "Narasimha", form: "The Man-Lion", desc: "Slew Hiranyakashipu to save Prahlada", icon: "🦁", color: "text-orange-500" },
    { id: 5, name: "Vamana", form: "The Dwarf", desc: "Subdued King Bali with three steps", icon: "👤", color: "text-yellow-400" },
    { id: 6, name: "Parashurama", form: "The Warrior-Sage", desc: "Wielder of the divine axe", icon: "🪓", color: "text-red-500" },
    { id: 7, name: "Rama", form: "The Perfect King", desc: "Hero of the Ramayana, embodiment of dharma", icon: "🏹", color: "text-blue-400" },
    { id: 8, name: "Krishna", form: "The Divine Cowherd", desc: "Teacher of the Bhagavad Gita", icon: "🪈", color: "text-blue-600" },
    { id: 9, name: "Buddha", form: "The Enlightened", desc: "Taught compassion and the middle path", icon: "☸️", color: "text-amber-400" },
    { id: 10, name: "Kalki", form: "The Future Warrior", desc: "Yet to come, will ride a white horse", icon: "🐴", color: "text-white" }
  ],

  deities: [
    { 
      id: 1, 
      name: "Ganesha", 
      role: "Remover of Obstacles", 
      desc: "The son of Shiva and Parvati, worshipped before all others.",
      icon: "🐘",
      category: "Sons of Shiva",
      color: "text-orange-400"
    },
    { 
      id: 2, 
      name: "Hanuman", 
      role: "The Divine Servant", 
      desc: "The Vanara hero of the Ramayana, symbol of strength and devotion.",
      icon: "🐒",
      category: "Vedic Gods",
      color: "text-red-400"
    },
    { 
      id: 3, 
      name: "Indra", 
      role: "King of Gods", 
      desc: "The Vedic god of lightning, storms, and war.",
      icon: "⚡",
      category: "Vedic Gods",
      color: "text-yellow-400"
    },
    { 
      id: 4, 
      name: "Agni", 
      role: "Fire God", 
      desc: "The messenger between humans and gods, present in all sacrifices.",
      icon: "🔥",
      category: "Vedic Gods",
      color: "text-orange-500"
    },
    { 
      id: 5, 
      name: "Surya", 
      role: "Sun God", 
      desc: "The eye of the world, giver of life and light.",
      icon: "☀️",
      category: "Planetary",
      color: "text-yellow-500"
    },
    { 
      id: 6, 
      name: "Kartikeya", 
      role: "God of War", 
      desc: "Commander of the divine army, son of Shiva.",
      icon: "🗡️",
      category: "Sons of Shiva",
      color: "text-red-500"
    },
    { 
      id: 7, 
      name: "Yama", 
      role: "God of Death", 
      desc: "Judge of the dead, keeper of dharma in the afterlife.",
      icon: "⚖️",
      category: "Vedic Gods",
      color: "text-gray-400"
    },
    { 
      id: 8, 
      name: "Varuna", 
      role: "God of Waters", 
      desc: "The cosmic ocean keeper, guardian of Rita (cosmic order).",
      icon: "🌊",
      category: "Vedic Gods",
      color: "text-blue-500"
    }
  ]
};

export const categories = ["All", "Vedic Gods", "Sons of Shiva", "Planetary"];
