export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  scentProfile: string;
  size?: string;
  imageUrl: string;
  notes?: {
    top: string;
    heart: string;
    base: string;
  };
  images?: string[];
  usageInstructions?: string;
  ritual?: string;
}

export const CATEGORIES = [
  { slug: "todos", name: "Todos" },
  { slug: "perfumes", name: "Perfumes" },
  { slug: "difusores", name: "Difusores" },
  { slug: "esencias-puras", name: "Esencias puras" },
  { slug: "hornillos", name: "Hornillos" },
  { slug: "velas", name: "Velas" },
  { slug: "lamparas-de-sal", name: "Lámparas de Sal" },
  { slug: "home-sprays", name: "Home Sprays" },
];

export const HOME_FEATURED_PRODUCT_IDS = [
  "aroma-textil-calma",
  "bruma-lino-imperial",
  "vela-ritual-noche",
  "difusor-aura-terracota",
  "perfume-luminous-serenity",
] as const;

export const SCENT_PROFILES = [
  { slug: "todos", name: "Todos los Aromas" },
  { slug: "madera", name: "Madera / Terroso" },
  { slug: "citrico", name: "Cítrico / Vibrante" },
  { slug: "floral", name: "Floral / Delicado" },
  { slug: "dulce", name: "Dulce / Envolvente" },
  { slug: "fresco", name: "Fresco / Limpio" },
];

export const PRODUCTS: Product[] = [
  {
    id: "aroma-textil-calma",
    name: "Aroma textil calma",
    description: "Aromatizante para ropa y ambientes con notas suaves para equilibrar la rutina y favorecer el descanso.",
    price: 18900,
    category: "home-sprays",
    scentProfile: "madera",
    size: "250ml",
    imageUrl: "https://images.unsplash.com/photo-1635870224044-b508144c710c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1635870224044-b508144c710c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    ],
    usageInstructions: "Pulverizar a unos 30 cm de distancia sobre sábanas, cortinas, ropa de cama o directamente en el aire para envolver el ambiente con una sensación de paz instantánea. Recomendado especialmente antes de dormir o durante tus momentos de lectura y relajación.",
    ritual: "Para un descanso profundo, sugerimos apagar las pantallas 30 minutos antes de dormir, ventilar la habitación y realizar 3 pulverizaciones de Calma sobre la almohada. Respirá hondo y dejá que las notas de lavanda silvestre y manzanilla preparen tu mente para el reposo.",
    notes: {
      top: "Lavanda silvestre, Bergamota",
      heart: "Manzanilla, Eucalipto dulce",
      base: "Sándalo, Almizcle blanco"
    }
  },
  {
    id: "bruma-lino-imperial",
    name: "Bruma de lino imperial",
    description: "Fragancia envolvente para textiles con salida limpia y fondo cálido. Perfecta para sábanas y cortinas.",
    price: 24500,
    category: "home-sprays",
    scentProfile: "fresco",
    size: "250ml",
    imageUrl: "https://images.unsplash.com/photo-1636410515179-20af87a59b1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Algodón puro, Hojas verdes",
      heart: "Jazmín del Cabo, Lirio de los valles",
      base: "Ámbar gris, Cedro dulce"
    }
  },
  {
    id: "vela-ritual-noche",
    name: "Vela ritual de noche",
    description: "Vela de cera de soja aromática vertida a mano, pensada para bajar el ritmo y preparar el descanso al final del día.",
    price: 31900,
    category: "velas",
    scentProfile: "dulce",
    size: "220g",
    imageUrl: "https://images.unsplash.com/photo-1608518246944-ff70bc1b9dbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Vainilla Bourbon, Flor de azahar",
      heart: "Coco tostado, Haba tonka",
      base: "Ámbar, Patchouli suave"
    }
  },
  {
    id: "difusor-aura-terracota",
    name: "Difusor aura terracota",
    description: "Difusor decorativo de varillas con presencia cálida para mesas, estantes y recibidores de la casa.",
    price: 32900,
    category: "difusores",
    scentProfile: "madera",
    size: "200ml",
    imageUrl: "https://images.unsplash.com/photo-1651197227567-1f7066bd3d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Cardamomo, Pimienta rosa",
      heart: "Sándalo amyris, Hojas de tabaco",
      base: "Cuero fino, Cedro de Virginia"
    }
  },
  {
    id: "lampara-sal-himalaya",
    name: "Lámpara de sal del Himalaya",
    description: "Lámpara tallada en roca de sal natural. Ioniza el ambiente y aporta una luz cálida y relajante ideal para meditación.",
    price: 45000,
    category: "lamparas-de-sal",
    scentProfile: "fresco",
    size: "Mediana (2-3 kg)",
    imageUrl: "https://images.unsplash.com/photo-1633730427321-f49ab5067971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Aire de montaña",
      heart: "Minerales puros",
      base: "Sal marina"
    }
  },
  {
    id: "perfume-luminous-serenity",
    name: "Luminous Serenity",
    description: "Nuestra fragancia insignia. Notas de sándalo y ámbar con un sutil y chispeante toque cítrico para vestir tu piel con calma.",
    price: 59000,
    category: "perfumes",
    scentProfile: "citrico",
    size: "100ml",
    imageUrl: "https://images.unsplash.com/photo-1759793500391-24a07d5a1269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Nerolí, Mandarina verde",
      heart: "Ámbar dorado, Jazmín de Sambac",
      base: "Sándalo australiano, Vainilla de Madagascar"
    }
  },
  {
    id: "vela-bosque-niebla",
    name: "Vela bosque de niebla",
    description: "Evocación a un paseo matutino entre pinos y rocío. Cera de soja natural en envase cerámico artesanal reutilizable.",
    price: 29800,
    category: "velas",
    scentProfile: "fresco",
    size: "200g",
    imageUrl: "https://images.unsplash.com/photo-1621256425101-7cd9a5df22d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Pino silvestre, Agujas de abeto",
      heart: "Rocío de la mañana, Eucalipto",
      base: "Musgo de roble, Cedro húmedo"
    }
  },
  {
    id: "difusor-citrus-zen",
    name: "Difusor Citrus Zen",
    description: "Notas cítricas de limón y verbena combinadas con el toque calmante del té verde. Revitaliza tus mañanas.",
    price: 27500,
    category: "difusores",
    scentProfile: "citrico",
    size: "200ml",
    imageUrl: "https://images.unsplash.com/photo-1660853142046-fd8c78d2b264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: "Verbena de limón, Pomelo rosado",
      heart: "Té verde, Lemongrass",
      base: "Jengibre, Cedro blanco"
    }
  }
];
