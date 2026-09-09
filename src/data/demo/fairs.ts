import type { Fair } from "@/types/fair";

const DEMO_FAIR_INPUTS: Omit<Fair, "id" | "createdAt" | "updatedAt">[] = [
  {
    title: "Feria de Bienestar & Diseño Orgánico",
    date: "Sábado 24 y Domingo 25 de Octubre",
    location: "Plaza Alemania, Palermo (CABA)",
    hours: "11:00 a 19:00 hs",
    description: "Un encuentro enfocado en la vida consciente y el diseño sustentable. Vení a probar en vivo todas nuestras esencias puras, difusores de varillas, y nuestra nueva línea textil. ¡Tendremos promos especiales por el fin de semana!",
    tag: "Próxima fecha",
    imageUrl: null,
  },
  {
    title: "Encuentro Botánico de Primavera",
    date: "Sábado 7 de Noviembre",
    location: "Paseo de la Costa, Vicente López (GBA)",
    hours: "12:00 a 20:00 hs",
    description: "Estaremos compartiendo una jornada dedicada a las plantas, aromas y la decoración de exteriores. Te esperamos en nuestro stand con todos los perfumes de autor y lámparas de sal talladas a mano.",
    tag: "Noviembre",
    imageUrl: null,
  }
];

export const DEMO_FAIRS: Fair[] = DEMO_FAIR_INPUTS.map((fair, index) => ({
  ...fair,
  id: `demo-fair-${index + 1}`,
  createdAt: "2026-09-01T00:00:00.000Z",
  updatedAt: "2026-09-01T00:00:00.000Z",
}));
