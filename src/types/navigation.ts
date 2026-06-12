export interface NavigationLink {
  name: string;
  href: string;
}

export const publicNavLinks: NavigationLink[] = [
  { name: "Tienda", href: "/tienda" },
  { name: "Revendedores", href: "/revendedores" },
  { name: "Mayoristas", href: "/mayoristas" },
  { name: "Nosotros", href: "/nosotros" },
];

export const footerShopLinks: NavigationLink[] = [
  { name: "Todos los productos", href: "/tienda" },
  { name: "Perfumes", href: "/tienda?category=perfumes" },
  { name: "Fragancias del Hogar", href: "/tienda?category=home-fragrances" },
];

export const footerBusinessLinks: NavigationLink[] = [
  { name: "Revendedores", href: "/revendedores" },
  { name: "Mayoristas", href: "/mayoristas" },
  { name: "Ingreso Emprendedores", href: "/login" },
];

export const footerLegalLinks: NavigationLink[] = [
  { name: "Políticas de Privacidad", href: "/politicas" },
  { name: "Términos del Servicio", href: "/terminos" },
];
