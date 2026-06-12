export type HomeAccentKind = "heart" | "spark";

export interface HomeHeroVisualAccent {
  kind: HomeAccentKind;
  top: string;
  left?: string;
  right?: string;
}

export interface HomeBenefit {
  icon: "truck" | "shield" | "refresh";
  label: string;
}

export interface HomePathOption {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface HomeFeaturedProduct {
  name: string;
  description: string;
  price: string;
  href: string;
  imageUrl: string;
  highlight?: boolean;
}

export interface HomeCategoryTile {
  title: string;
  href: string;
  imageUrl: string;
  size: "large" | "wide" | "small";
}

export interface HomeEssencePhoto {
  alt: string;
  imageUrl: string;
}

export const heroVisualAccents: HomeHeroVisualAccent[] = [
  { kind: "heart", top: "6%", left: "3%" },
  { kind: "spark", top: "14%", left: "16%" },
  { kind: "heart", top: "28%", left: "9%" },
  { kind: "spark", top: "38%", left: "22%" },
  { kind: "heart", top: "58%", left: "6%" },
  { kind: "spark", top: "76%", left: "18%" },
  { kind: "heart", top: "10%", right: "8%" },
  { kind: "spark", top: "22%", right: "18%" },
  { kind: "heart", top: "48%", right: "12%" },
  { kind: "spark", top: "72%", right: "6%" },
];

export const homeBenefits: HomeBenefit[] = [
  {
    icon: "truck",
    label: "ENVÍO GRATIS A PARTIR DE $50.000",
  },
  {
    icon: "shield",
    label: "PAGOS 100% SEGUROS",
  },
  {
    icon: "refresh",
    label: "CAMBIOS SIN COSTO",
  },
];

export const entrepreneurPaths: HomePathOption[] = [
  {
    title: "COMPRA MAYORISTA",
    description: "Ideal para locales o spas que deseen incorporar nuestra línea.",
    ctaLabel: "SOLICITAR LISTA",
    href: "/mayoristas",
  },
  {
    title: "SÉ REVENDEDOR",
    description: "Iniciá tu negocio vendiendo nuestros productos por catálogo.",
    ctaLabel: "UNIRSE AHORA",
    href: "/revendedores",
  },
];

export const featuredProducts: HomeFeaturedProduct[] = [
  {
    name: "Aroma textil calma",
    description:
      "Aromatizante para ropa y ambientes con notas suaves para equilibrar la rutina.",
    price: "$18.900",
    href: "/tienda",
    imageUrl:
      "https://images.unsplash.com/photo-1635870224044-b508144c710c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    highlight: true,
  },
  {
    name: "Bruma de lino imperial",
    description:
      "Fragancia envolvente para textiles con salida limpia y fondo cálido.",
    price: "$24.500",
    href: "/tienda",
    imageUrl:
      "https://images.unsplash.com/photo-1636410515179-20af87a59b1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    name: "Vela ritual de noche",
    description:
      "Vela aromática pensada para bajar el ritmo y preparar el descanso.",
    price: "$31.900",
    href: "/tienda",
    imageUrl:
      "https://images.unsplash.com/photo-1651197227567-1f7066bd3d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    name: "Difusor aura terracota",
    description:
      "Difusor decorativo con presencia cálida para mesas, estantes y recibidores.",
    price: "$32.900",
    href: "/tienda",
    imageUrl:
      "https://images.unsplash.com/photo-1651197227567-1f7066bd3d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
];

export const categoryTiles: HomeCategoryTile[] = [
  {
    title: "PERFUMES",
    href: "/tienda?category=perfumes",
    imageUrl:
      "https://images.unsplash.com/photo-1759793500391-24a07d5a1269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    size: "large",
  },
  {
    title: "LÁMPARAS DE SAL",
    href: "/tienda?category=lamparas-de-sal",
    imageUrl:
      "https://images.unsplash.com/photo-1633730427321-f49ab5067971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    size: "wide",
  },
  {
    title: "HOME SPRAYS",
    href: "/tienda?category=home-sprays",
    imageUrl:
      "https://images.unsplash.com/photo-1660853142046-fd8c78d2b264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    size: "small",
  },
  {
    title: "VELAS",
    href: "/tienda?category=velas",
    imageUrl:
      "https://images.unsplash.com/photo-1621256425101-7cd9a5df22d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    size: "small",
  },
];

export const essencePhotos: HomeEssencePhoto[] = [
  {
    alt: "Detalle de fragancias Equli en una repisa luminosa",
    imageUrl:
      "https://images.unsplash.com/photo-1708486855543-6010a133280f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    alt: "Velas y textiles en un entorno cálido",
    imageUrl:
      "https://images.unsplash.com/photo-1633414203026-2d9d9e4eae94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    alt: "Mesa serena con detalles naturales y fragancias",
    imageUrl:
      "https://images.unsplash.com/photo-1564020799643-54f7ab923d61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    alt: "Escena de bienestar con luz suave y aromas",
    imageUrl:
      "https://images.unsplash.com/photo-1617361194384-1852022fe186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
];
