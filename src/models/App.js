export const apps = [
  {
    id: 'word-quiz',
    name: 'Word Quiz',
    tagline: {
      tr: 'İngilizce–Türkçe kelime öğrenmenin kolay yolu',
      en: 'The easy way to learn English–Turkish vocabulary',
    },
    description: {
      tr: 'Hızlı quizlerle kendini test et, kelime dağarcığını geliştir ve her gün ilerlemeni takip et. Basit, eğlenceli ve günlük kullanıma uygun bir eğitim uygulaması.',
      en: 'Test yourself with quick quizzes, grow your vocabulary, and track daily progress. A simple, fun education app for everyday use.',
    },
    category: { tr: 'Eğitim', en: 'Education' },
    status: 'live',
    accent: '#38bdf8',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ravencore.mobile_english',
    featured: true,
    icon: '/apps/word-quiz-icon.png',
    screenshots: [
      '/apps/word-quiz-screen-1.jpg',
      '/apps/word-quiz-screen-2.jpg',
      '/apps/word-quiz-screen-3.jpg',
    ],
    playStore: {
      downloads: '10+',
      rating: null,
      reviewCount: null,
      lastUpdated: '2026-06-15',
    },
  },
  {
    id: 'quiz-arena',
    name: 'Quiz Arena',
    tagline: {
      tr: 'Rekabetçi bilgi yarışması — arenaya çık, kulübünle yarış',
      en: 'Competitive trivia battles — enter the arena, compete with your club',
    },
    description: {
      tr: 'Gerçek zamanlı bilgi düelloları, kulüpler, koleksiyon kartları ve Forge sistemi. Doğru cevaplarla yüksel, kartlarını topla, arenada zirveye oyna.',
      en: 'Real-time trivia duels, clubs, collectible album cards, and the Forge system. Climb with correct answers, collect your cards, and play for the top of the arena.',
    },
    features: {
      tr: [
        'Gerçek zamanlı düellolar ve Blitz modu',
        'Kulüpler, kulüp savaşları ve sohbet',
        'Albüm kartları ve Forge sistemi',
        'Cyber Pass ve liderlik tabloları',
      ],
      en: [
        'Real-time duels and Blitz mode',
        'Clubs, club wars, and chat',
        'Album cards and the Forge system',
        'Cyber Pass and leaderboards',
      ],
    },
    category: { tr: 'Bilgi Yarışması', en: 'Trivia' },
    status: 'development',
    accent: '#f59e0b',
    playStoreUrl: null,
    featured: false,
    icon: '/apps/quiz-arena-icon.png',
    screenshots: [
      '/apps/quiz-arena-screen-1.jpg',
      '/apps/quiz-arena-screen-2.jpg',
      '/apps/quiz-arena-screen-3.jpg',
      '/apps/quiz-arena-screen-4.jpg',
    ],
    playStore: null,
  },
  {
    id: 'chasing-fish',
    name: 'Chasing Fish',
    tagline: {
      tr: 'Sürükleyici bir balıkçılık RPG deneyimi',
      en: 'An immersive fishing RPG experience',
    },
    description: {
      tr: 'Oltanı at, nadir balıkları yakala, ekipmanını geliştir. Keşif, koleksiyon ve ilerleme odaklı rahatlatıcı bir balıkçılık RPG\'si.',
      en: 'Cast your line, catch rare fish, and upgrade your gear. A relaxing fishing RPG built around exploration, collection, and progression.',
    },
    features: {
      tr: [
        '5 nadirlik seviyesi ve Fishdex koleksiyonu',
        'Ekipman geliştirme ve Forge',
        'Turnuvalar, görevler ve Battle Pass',
        'Bölgeler, hava durumu ve boss avları',
      ],
      en: [
        '5 rarity tiers and the Fishdex collection',
        'Gear upgrades and the Forge',
        'Tournaments, quests, and Battle Pass',
        'Zones, weather, and boss hunts',
      ],
    },
    category: { tr: 'RPG', en: 'RPG' },
    status: 'development',
    accent: '#22d3ee',
    playStoreUrl: null,
    featured: false,
    icon: null,
    screenshots: [
      '/apps/chasing-fish-screen-1.jpg',
      '/apps/chasing-fish-screen-2.jpg',
    ],
    playStore: null,
  },
]

export const statusLabels = {
  live: 'live',
  beta: 'beta',
  development: 'development',
  planned: 'planned',
}
