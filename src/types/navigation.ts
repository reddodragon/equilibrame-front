export interface NavigationLink {
  name: string;
  href: string;
}

export const publicNavLinks: NavigationLink[] = [
  { name: "Productos", href: "/tienda" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Revendedores", href: "/revendedores" },
];

export const footerShopLinks: NavigationLink[] = [
  { name: "Productos", href: "/tienda" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Sumate", href: "/revendedores" },
  { name: "Contacto", href: "/#contacto" },
];

export const footerBusinessLinks: NavigationLink[] = [
  { name: "Perfumes", href: "/tienda?category=perfumes" },
  { name: "Difusores", href: "/tienda?category=difusores" },
  { name: "Lámparas de sal", href: "/tienda?category=lamparas-de-sal" },
  { name: "Almohadillas", href: "/tienda" },
];

export const footerLegalLinks: NavigationLink[] = [
  { name: "Términos y condiciones", href: "/terminos" },
  { name: "Política de privacidad", href: "/politicas" },
];
