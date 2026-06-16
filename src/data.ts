import { Product, Review } from './types';

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'oud-imperial',
    name: 'Oud Impérial',
    brand: 'Luxury Perfumes Elite',
    price: 245,
    rating: 4.9,
    reviewsCount: 18,
    category: 'Oud',
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An majestic tribute to traditional Middle Eastern perfumery. Oud Impérial opens with a bold, resinous warmth, blending Cambodian Agarwood with rare spices, leading into a creamy, smoky dried amber base that commands presence and sophistication.',
    ingredients: ['Cambodian Oud', 'Saffron', 'Damask Rose', 'Sandalwood', 'Patchouli', 'Virginia Cedar', 'Incense', 'Organic Cane Alcohol'],
    stock: 12,
    volume: '100ml',
    isBestseller: true,
    isFeatured: true,
    notes: {
      top: 'Saffron, Nutmeg, Lavender',
      heart: 'Cambodian Oud Wood, Natural Leather',
      base: 'Sandalwood, Patchouli, Ambergris'
    }
  },
  {
    id: 'rose-de-minuit',
    name: 'Rose de Minuit',
    brand: 'Luxury Perfumes Privé',
    price: 195,
    rating: 4.8,
    reviewsCount: 24,
    category: 'Floral',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A dark, seductive velvet rose that blooms only under moonlight. Infused with blackcurrant nectar, Turkish rose absolute, and warm Indonesian patchouli, Rose de Minuit is a sensual and mysterious statement scent.',
    ingredients: ['Turkish Rose Absolute', 'Blackcurrant Nectar', 'Patchouli', 'Madagascar Vanilla', 'Pink Pepper', 'White Musk'],
    stock: 8,
    volume: '100ml',
    isBestseller: true,
    isFeatured: true,
    notes: {
      top: 'Pink Pepper, Blackcurrant Berry',
      heart: 'Turkish Rose Absolute, Iris Concrete',
      base: 'Indonesian Patchouli, Velvet Oud, Bourbon Vanilla'
    }
  },
  {
    id: 'citrus-splendour',
    name: 'Citrus Splendour',
    brand: 'Luxury Perfumes Resort',
    price: 165,
    rating: 4.7,
    reviewsCount: 15,
    category: 'Fresh',
    image: 'https://ik.imagekit.io/72dmudtmj/100-cityman-extrait-de-parfum-extrait-de-parfum-b-perfume-men-original-imahccxteppvzusz.webp',
    images: [
      'https://ik.imagekit.io/72dmudtmj/100-cityman-extrait-de-parfum-extrait-de-parfum-b-perfume-men-original-imahccxteppvzusz.webp',
      'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Capturing the golden glow of an Italian coastal summer afternoon. Crisp Calabrian bergamot, zesty Sicilian lemon, and fresh sea breeze accord meet a subtle base of herbal sage and dry cedarwood.',
    ingredients: ['Calabrian Bergamot', 'Sicilian Lemon', 'Sea Salt Accord', 'Clary Sage', 'White Ambergris', 'Haitian Vetiver'],
    stock: 22,
    volume: '100ml',
    isBestseller: false,
    isFeatured: true,
    notes: {
      top: 'Bergamot, Grapefruit, Sea Salt',
      heart: 'Neroli Blossom, Clary Sage, Mint Leaf',
      base: 'White Ambergris, Haitian Vetiver, Driftwood'
    }
  },
  {
    id: 'oriental-vanille',
    name: 'Ambre Orientale',
    brand: 'Luxury Perfumes Privé',
    price: 210,
    rating: 4.9,
    reviewsCount: 31,
    category: 'Oriental',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An opulent journey through spice markets and golden desert pavilions. Sweet vanilla pod absolute combined with smoldering benzoin resin, ground cardamoms, and velvety labdanum highlights this eternal amber masterpiece.',
    ingredients: ['Vanilla Pod Absolute', 'Benzoin Resin', 'Guatemalan Cardamom', 'Labdanum', 'Roasted Tonka Bean', 'Cinnamon Bark'],
    stock: 14,
    volume: '100ml',
    isBestseller: true,
    isFeatured: false,
    notes: {
      top: 'Cinnamon Bark, Guatemalan Cardamom',
      heart: 'Siam Benzoin, Labdanum, Honeyed Rose',
      base: 'Madagascar Vanilla, Roasted Tonka, Sandalwood'
    }
  },
  {
    id: 'santal-noble',
    name: 'Santal Noble',
    brand: 'Luxury Perfumes Atelier',
    price: 185,
    rating: 4.6,
    reviewsCount: 19,
    category: 'Woody',
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Creamy, intellectual, and dry. Santal Noble contrasts rich, milky Australian Sandalwood with clean papyrus grass and rugged Virginian leather. A comforting second-skin fragrance for the ultimate aesthetic purist.',
    ingredients: ['Australian Sandalwood', 'Papyrus Accord', 'Leather', 'Cardamom Essence', 'Iris Butter', 'Virginia Cedarwood', 'Ambroxan'],
    stock: 19,
    volume: '100ml',
    isBestseller: false,
    isFeatured: false,
    notes: {
      top: 'Cardamom, Violet Leaves',
      heart: 'Papyrus Wood, Iris Butter, Leather',
      base: 'Australian Sandalwood, Virginia Cedarwood, Amber'
    }
  },
  {
    id: 'blanc-minimaliste',
    name: 'Blanc Minimaliste',
    brand: 'Luxury Perfumes Atelier',
    price: 155,
    rating: 4.5,
    reviewsCount: 9,
    category: 'Fresh',
    image: 'https://ik.imagekit.io/72dmudtmj/images.jpg',
    images: [
      'https://ik.imagekit.io/72dmudtmj/images.jpg',
      'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A poetic, laundry-fresh composition mimicking starched white shirts, soft sunlight, and pure cotton sheets. Balanced by sparkling aldehyde streams, fresh orange leaves, and a feather-soft musk cocoon.',
    ingredients: ['Clean Aldehydes', 'White Musk', 'Star Jasmine', 'Orange Blossom Oil', 'Blonde Woods', 'Ozone Accord'],
    stock: 25,
    volume: '50ml',
    isBestseller: false,
    isFeatured: false,
    notes: {
      top: 'Squeezed Aldehydes, White Rose, Pink Pepper',
      heart: 'Orange Flower, Violet Leaf, Peony',
      base: 'Blonde Woods, Sandalwood, Velvet Musk'
    }
  }
];

export const DEFAULT_REVIEWS: Record<string, Review[]> = {
  'oud-imperial': [
    {
      id: 'rev-1',
      userId: 'user-002',
      userName: 'Alexander Wright',
      rating: 5,
      comment: 'An absolutely masterful blend. The oud is rich, authentic, and smoky without being overwhelming. Perfect longevity—it stays on my skin for over 12 hours easily. Truly premium luxury.',
      createdAt: '2026-05-10T14:30:00Z'
    },
    {
      id: 'rev-2',
      userId: 'user-003',
      userName: 'Siddharth Nair',
      rating: 5,
      comment: 'Absolutely hypnotic scent. Truly captures the essence of classic Eastern resin with unmatched projection. Worth every single penny and the packaging is stunning!',
      createdAt: '2026-06-01T09:15:00Z'
    }
  ],
  'rose-de-minuit': [
    {
      id: 'rev-3',
      userId: 'user-004',
      userName: 'Elena Rostova',
      rating: 5,
      comment: 'This is the most sensual rose perfume I have ever sprayed. It is mystical, velvet-like, and slightly dark. Countless compliments when wearing it in evenings.',
      createdAt: '2026-05-20T20:45:00Z'
    },
    {
      id: 'rev-4',
      userId: 'user-005',
      userName: 'Clara Dupond',
      rating: 4,
      comment: 'Beautiful blend of Turkish rose and warm spices. It dries down to a sweet patchouli-vanilla that is incredibly cozy. Projection is outstanding.',
      createdAt: '2026-06-05T11:20:00Z'
    }
  ]
};

export const COUPONS: Record<string, number> = {
  'LUXURY20': 0.20, // 20% discount
  'WELCOME10': 0.10, // 10% discount
  'ROYAL50': 0.50, // 50% discount for demonstration/testing
};
