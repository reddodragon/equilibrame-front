import type {
  CatalogCategory,
  CatalogFilters,
  CatalogProduct,
  ProductListResponse,
  ProductQuery,
} from "@/types/catalog";

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "perfumes",
  "difusores",
  "esencias-puras",
  "hornillos",
  "velas",
  "lamparas-de-sal",
  "home-sprays",
].map((slug, index) => ({
  id: `category-${index}`,
  slug,
  name:
    {
      perfumes: "Perfumes",
      difusores: "Difusores",
      "esencias-puras": "Esencias puras",
      hornillos: "Hornillos",
      velas: "Velas",
      "lamparas-de-sal": "Lámparas de Sal",
      "home-sprays": "Home Sprays",
    }[slug] ?? slug,
  description: null,
  imageUrl: null,
}));

function product(
  id: string,
  name: string,
  category: string,
  scentProfile: string,
  price: number,
  isFeatured: boolean
): CatalogProduct {
  const categoryData = CATALOG_CATEGORIES.find((item) => item.slug === category)!;

  return {
    id,
    slug: id,
    name,
    description: `Descripción de ${name}`,
    price,
    category: {
      id: categoryData.id,
      name: categoryData.name,
      slug: categoryData.slug,
    },
    scentProfile,
    size: "250ml",
    imageUrl: `https://example.com/${id}.jpg`,
    images: [`https://example.com/${id}.jpg`],
    notes: null,
    usageInstructions: null,
    ritual: null,
    isFeatured,
    isBestSeller: false,
    stock: 10,
  };
}

export const CATALOG_PRODUCTS = [
  product("aroma-textil-calma", "Aroma textil calma", "home-sprays", "madera", 18900, true),
  product("bruma-lino-imperial", "Bruma de lino imperial", "home-sprays", "fresco", 24500, true),
  product("vela-ritual-noche", "Vela ritual de noche", "velas", "dulce", 31900, true),
  product("difusor-aura-terracota", "Difusor aura terracota", "difusores", "madera", 32900, true),
  product(
    "perfume-luminous-serenity",
    "Luminous Serenity",
    "perfumes",
    "citrico",
    59000,
    true
  ),
  product("difusor-citrus-zen", "Difusor Citrus Zen", "difusores", "citrico", 27500, false),
];

export const CATALOG_FILTERS: CatalogFilters = {
  scentProfiles: [
    { slug: "madera", name: "Madera / Terroso" },
    { slug: "citrico", name: "Cítrico / Vibrante" },
    { slug: "dulce", name: "Dulce / Envolvente" },
    { slug: "fresco", name: "Fresco / Limpio" },
  ],
};

export function getProductList(query: ProductQuery): ProductListResponse {
  const normalizedSearch = query.search?.toLowerCase();
  const items = CATALOG_PRODUCTS.filter(
    (item) =>
      (!query.category || item.category.slug === query.category) &&
      (!query.scentProfile || item.scentProfile === query.scentProfile) &&
      (query.featured === undefined || item.isFeatured === query.featured) &&
      (!normalizedSearch ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch))
  );

  return {
    items,
    total: items.length,
    page: 1,
    limit: query.limit ?? 24,
    totalPages: items.length ? 1 : 0,
  };
}
