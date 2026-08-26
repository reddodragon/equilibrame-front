"use client";

import * as React from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  Plus,
  Edit2,
  Trash2,
  Loader2,
  X,
  UploadCloud,
  Eye,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fairsService,
  type CreateFairInput,
  type Fair,
} from "@/services/fairs-service";

// Componentes botánicos decorativos
function BotanicalLeafRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 90C30 80 50 50 50 10"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M50 10C53 22 47 30 40 28C35 25 42 12 50 10Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

function BotanicalLeafLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="scale(-1, 1) translate(-100, 0)">
        <path
          d="M10 90C30 80 50 50 50 10"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M50 10C53 22 47 30 40 28C35 25 42 12 50 10Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
}

// Componente de flyer botánico generativo por código para ferias sin imagen cargada
function BotanicalFlyerPlaceholder({ title, date, location }: { title: string; date: string; location: string }) {
  return (
    <div className="relative w-full h-full min-h-[300px] bg-gradient-to-br from-[#17362e] to-[#0c1f1a] overflow-hidden flex flex-col justify-between p-6 text-white border-b border-surface-container/60 select-none">
      {/* Círculos y hojas decorativas de fondo */}
      <div className="absolute top-[-10%] right-[-10%] w-48 h-48 rounded-full bg-accent-mint/5 blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 rounded-full bg-accent-warm/5 blur-2xl pointer-events-none" />
      <BotanicalLeafLeft className="absolute -left-12 -bottom-12 w-48 h-48 text-accent-mint/10 pointer-events-none rotate-12" />

      {/* Marca / Branding superior */}
      <div className="relative z-10 flex justify-between items-center">
        <span className="font-display text-sm tracking-[0.3em] font-light text-accent-mint/80">
          EQULI
        </span>
        <span className="font-label text-[9px] font-bold uppercase tracking-widest text-accent-warm bg-white/5 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-xs">
          Evento Oficial
        </span>
      </div>

      {/* Info central de la feria */}
      <div className="relative z-10 my-auto text-center px-2 py-4">
        <span className="font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-warm block mb-2">
          Invitación Especial
        </span>
        <h4 className="font-display text-lg sm:text-xl font-medium leading-snug tracking-wide text-white/95 balance mb-1">
          {title}
        </h4>
        <div className="w-8 h-[1px] bg-accent-mint/40 mx-auto my-3" />
        <p className="text-xs text-white/70 italic max-w-[200px] mx-auto line-clamp-2">
          {location}
        </p>
      </div>

      {/* Info inferior de fecha */}
      <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-white/60">
        <span className="font-label tracking-wider uppercase font-semibold">Te Esperamos</span>
        <span className="font-semibold text-accent-mint tracking-wide">{date.split(" y ")[0] || date}</span>
      </div>
    </div>
  );
}

// Fallback estático en caso de que no haya ferias cargadas en la BD
const FALLBACK_FAIRS: Omit<Fair, "id" | "createdAt" | "updatedAt">[] = [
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

export default function NovedadesPage() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";

  // Estados locales
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  const [zoomedImage, setZoomedImage] = React.useState<string | null>(null);

  // Estados de Administración
  const [isAdminPanelOpen, setIsAdminPanelOpen] = React.useState(false);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingFair, setEditingFair] = React.useState<Fair | null>(null);

  // Campos del Formulario
  const [formTitle, setFormTitle] = React.useState("");
  const [formTag, setFormTag] = React.useState("");
  const [formDate, setFormDate] = React.useState("");
  const [formLocation, setFormLocation] = React.useState("");
  const [formHours, setFormHours] = React.useState("");
  const [formDescription, setFormDescription] = React.useState("");
  const [formImageUrl, setFormImageUrl] = React.useState<string | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);

  // Fetch de Ferias
  const { data: dbFairs, isLoading: isFairsLoading } = useQuery<Fair[]>({
    queryKey: ["fairs"],
    queryFn: () => fairsService.getAll(),
  });

  // Combinar con Fallbacks si la base de datos está vacía
  const fairs = React.useMemo(() => {
    if (!dbFairs || dbFairs.length === 0) {
      return FALLBACK_FAIRS.map((f, i) => ({
        ...f,
        id: `fallback-${i}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })) as Fair[];
    }
    return dbFairs;
  }, [dbFairs]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: (newFair: CreateFairInput) => fairsService.create(newFair),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fairs"] });
      closeForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateFairInput> }) =>
      fairsService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fairs"] });
      closeForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fairsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fairs"] });
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
  };

  const getFullImageUrl = (path: string | null | undefined) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api").replace(/\/api$/, "");
    return `${apiUrl}${path}`;
  };

  // Abrir Formulario para Crear
  const openCreateForm = () => {
    setEditingFair(null);
    setFormTitle("");
    setFormTag("Próxima fecha");
    setFormDate("");
    setFormLocation("");
    setFormHours("");
    setFormDescription("");
    setFormImageUrl(null);
    setIsFormOpen(true);
  };

  // Abrir Formulario para Editar
  const openEditForm = (fair: Fair) => {
    setEditingFair(fair);
    setFormTitle(fair.title);
    setFormTag(fair.tag);
    setFormDate(fair.date);
    setFormLocation(fair.location);
    setFormHours(fair.hours);
    setFormDescription(fair.description);
    setFormImageUrl(fair.imageUrl ?? null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingFair(null);
  };

  // Subir Archivo/Flyer
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const res = await fairsService.uploadFlyer(file);
      setFormImageUrl(res.url);
    } catch (err) {
      alert("Error al subir el flyer. Intentá con una imagen más liviana.");
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  // Guardar Formulario
  const handleSaveFair = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      title: formTitle,
      tag: formTag,
      date: formDate,
      location: formLocation,
      hours: formHours,
      description: formDescription,
      imageUrl: formImageUrl,
    };

    if (editingFair) {
      updateMutation.mutate({ id: editingFair.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleDeleteFair = (id: string) => {
    if (confirm("¿Estás seguro de que querés eliminar esta feria?")) {
      deleteMutation.mutate(id);
    }
  };

  const pointsOfSale = [
    {
      name: "Showroom Palermo (Oficial)",
      address: "Honduras 4800, Piso 2 (Timbre B) - Palermo, CABA",
      hours: "Lunes a Sábados de 14:00 a 20:00 hs",
      detail: "Coordiná tu visita previamente por WhatsApp para probar todas nuestras líneas con asesoramiento uno a uno.",
    },
    {
      name: "Aura Multiespacio (San Isidro)",
      address: "Belgrano 320 - San Isidro, GBA Norte",
      hours: "Martes a Sábados de 10:00 a 19:30 hs",
      detail: "Punto de retiro y venta oficial de lámparas de sal del Himalaya, difusores y esencias puras.",
    },
    {
      name: "Alba Concept Store (Córdoba)",
      address: "Av. Rafael Núñez 4200 - Cerro de las Rosas, Córdoba Capital",
      hours: "Lunes a Viernes de 9:30 a 19:00 hs | Sábados de 10:00 a 13:30 hs",
      detail: "Encontrá una selección exclusiva de nuestras velas ritual de soja y brumas de lino imperial.",
    }
  ];

  return (
    <main className="min-h-screen bg-[#fcfbfa] overflow-hidden relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-surface-container py-16 md:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,#fcfbfa_50%,#f3ece4_100%)] opacity-70" />

        {/* Hojas botánicas decorativas */}
        <BotanicalLeafRight className="absolute right-[-8%] top-[5%] w-[28rem] h-[28rem] text-accent-mint/12 opacity-50 pointer-events-none rotate-[15deg]" />
        <BotanicalLeafLeft className="absolute left-[-6%] bottom-[5%] w-[22rem] h-[22rem] text-accent-warm/12 opacity-30 pointer-events-none -rotate-[20deg]" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 relative z-10 text-center max-w-[800px] space-y-6">
          <div>
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-warm bg-[#f8f2ea] px-4 py-2 rounded-full inline-block shadow-sm">
              Encuentros y bienestar
            </span>
          </div>
          <h1 className="font-display text-5xl font-medium leading-[1.12] text-primary sm:text-6xl lg:text-[4.25rem]">
            Novedades & <br />
            <span className="italic font-medium text-accent-warm relative">
              Próximas Ferias
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-accent-mint rounded-full opacity-40" />
            </span>
          </h1>
          <p className="text-lg leading-[1.7] text-on-surface-variant/90 md:text-xl max-w-[680px] mx-auto">
            Descubrí los próximos eventos al aire libre donde nos podés visitar en persona, probá nuestras fragancias de bienestar y encontrá los puntos de venta oficiales más cercanos a vos.
          </p>
        </div>
      </section>

      {/* Upcoming Fairs Section */}
      <section className="bg-[#fcfbfa] py-20 md:py-28 relative">
        <BotanicalLeafRight className="absolute right-[-10%] top-[30%] w-[26rem] h-[26rem] text-accent-stone/12 opacity-40 pointer-events-none rotate-[45deg]" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 space-y-16 relative z-10">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-warm bg-[#f8f2ea] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Encuentros en Vivo
            </span>
            <h2 className="font-display text-4xl italic text-primary md:text-[3rem] leading-tight">
              Próximas Ferias
            </h2>
            <p className="text-base text-on-surface-variant/80 md:text-lg max-w-xl mx-auto">
              Te invitamos a visitarnos en nuestro stand. Vas a poder oler todas nuestras fragancias, comprar directo y charlar con nosotros.
            </p>

            {isAdmin && (
              <div className="pt-4 flex justify-center">
                <button
                  onClick={() => setIsAdminPanelOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent-mint text-primary px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-white active:scale-95 shadow-md transition-all cursor-pointer"
                >
                  <Settings className="h-4 w-4 animate-spin-slow" />
                  Gestionar Ferias
                </button>
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto items-stretch">
            {isFairsLoading ? (
              <div className="flex justify-center items-center py-16 col-span-full">
                <Loader2 className="h-10 w-10 animate-spin text-accent-warm" />
              </div>
            ) : fairs.length === 0 ? (
              <p className="text-center text-on-surface-variant italic col-span-full">No hay próximas ferias agendadas en este momento.</p>
            ) : (
              fairs.map((feria) => {
                const hasFlyer = !!feria.imageUrl;
                const fullImageUrl = getFullImageUrl(feria.imageUrl);

                return (
                  <article
                    key={feria.id}
                    className="flex flex-col rounded-[2.5rem] border border-accent-mint/35 bg-gradient-to-br from-white to-[#fdfcfb] text-primary shadow-[0_12px_35px_rgba(23,54,46,0.02)] hover:shadow-[0_24px_55px_rgba(210,125,45,0.06)] hover:border-accent-warm/40 transition-all duration-500 ease-out hover:-translate-y-2 overflow-hidden h-full"
                  >
                    {/* Contenedor del Flyer (Imagen o Placeholder) */}
                    <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden group cursor-zoom-in border-b border-surface-container/60 bg-accent-cream/20 shrink-0">
                      {hasFlyer ? (
                        <>
                          <Image
                            src={fullImageUrl}
                            alt={`Flyer de ${feria.title}`}
                            fill
                            unoptimized
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            onClick={() => setZoomedImage(fullImageUrl)}
                          />
                          <div
                            className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            onClick={() => setZoomedImage(fullImageUrl)}
                          >
                            <span className="bg-white/95 text-primary text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                              <Eye className="h-3.5 w-3.5 text-accent-warm" />
                              Ampliar Flyer
                            </span>
                          </div>
                        </>
                      ) : (
                        <BotanicalFlyerPlaceholder
                          title={feria.title}
                          date={feria.date}
                          location={feria.location}
                        />
                      )}

                      {/* Tag flotante */}
                      <span className="absolute top-4 left-4 z-20 font-label text-[10px] font-bold uppercase tracking-widest text-accent-warm bg-[#f8f2ea] px-3.5 py-1.5 rounded-full shadow-sm">
                        {feria.tag}
                      </span>
                    </div>

                    {/* Detalles de la Feria */}
                    <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-6">
                      <div className="space-y-3">
                        <h3 className="font-display text-xl sm:text-2xl font-medium text-primary leading-snug line-clamp-2" title={feria.title}>
                          {feria.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-on-surface-variant/90 line-clamp-4" title={feria.description}>
                          {feria.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-surface-container/60 space-y-3">
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#17362e]">
                          <Calendar className="h-4 w-4 text-accent-warm shrink-0" />
                          <div className="truncate">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-accent-stone">Fecha</p>
                            <span className="font-semibold text-xs sm:text-sm">{feria.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#17362e]">
                          <MapPin className="h-4 w-4 text-accent-warm shrink-0" />
                          <div className="truncate">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-accent-stone">Lugar</p>
                            <span className="text-xs sm:text-sm">{feria.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#17362e]">
                          <Clock className="h-4 w-4 text-accent-warm shrink-0" />
                          <div className="truncate">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-accent-stone">Horario</p>
                            <span className="text-xs sm:text-sm">{feria.hours}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-b from-[#f3ece4]/40 via-[#ebe2d9]/60 to-[#fcfbfa] py-16 md:py-24 relative">
        <div className="mx-auto w-full max-w-[1100px] px-5 relative z-10">
          <div className="bg-gradient-to-br from-[#17362e] to-[#0c1f1a] rounded-[2.5rem] p-8 md:p-14 text-white relative overflow-hidden shadow-[0_24px_60px_rgba(23,54,46,0.18)]">
            <BotanicalLeafLeft className="absolute -left-16 -bottom-16 w-64 h-64 text-accent-mint/10 pointer-events-none" />
            <BotanicalLeafRight className="absolute -right-16 -top-16 w-64 h-64 text-accent-mint/10 pointer-events-none" />

            <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
              <div className="space-y-4">
                <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent-mint">
                  Comunidad de Bienestar
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-medium leading-tight">
                  Suscribite a nuestro Newsletter
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-white/85">
                  Recibí novedades sobre nuevos lanzamientos de aromas de autor, fechas confirmadas de ferias en tu zona y beneficios exclusivos antes que nadie.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-[2rem]">
                {isSubscribed ? (
                  <div className="flex flex-col items-center justify-center gap-4 text-center py-6">
                    <CheckCircle className="h-12 w-12 text-accent-mint" />
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold">¡Gracias por sumarte, {name}!</h3>
                      <p className="text-sm text-white/80">Ya estás registrado. Te enviaremos novedades pronto.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-white/70">Nombre</span>
                      <Input
                        required
                        type="text"
                        placeholder="Ej. Sofía Benítez"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder-white/40 h-11 focus:border-accent-mint focus:bg-white/15"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-white/70">Email</span>
                      <Input
                        required
                        type="email"
                        placeholder="Ej. sofia@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder-white/40 h-11 focus:border-accent-mint focus:bg-white/15"
                      />
                    </label>
                    <Button
                      type="submit"
                      className="mt-2 h-12 w-full bg-accent-mint text-[#17362e] font-label text-xs font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-primary transition-colors"
                    >
                      SUSCRIBIRME
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Points of Sale Section */}
      <section className="bg-accent-cream/55 py-20 md:py-28 relative">
        <BotanicalLeafLeft className="absolute left-[-8%] bottom-[5%] w-[26rem] h-[26rem] text-accent-mint/12 opacity-50 pointer-events-none -rotate-[35deg]" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 space-y-16 relative z-10">
          <div className="space-y-3 text-center max-w-3xl mx-auto">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-warm bg-[#fcfbfa] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Dónde Encontrarnos
            </span>
            <h2 className="font-display text-4xl italic text-primary md:text-[3rem] leading-tight">
              Puntos de Venta
            </h2>
            <p className="text-base text-on-surface-variant/80 md:text-lg max-w-xl mx-auto">
              Además de nuestra tienda online, podés adquirir nuestros productos en nuestros espacios oficiales o en tiendas amigas aliadas.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pt-4">
            {pointsOfSale.map((point) => (
              <div
                key={point.name}
                className="rounded-3xl border border-surface-container bg-white p-7 text-primary shadow-[0_10px_30px_rgba(23,54,46,0.02)] hover:shadow-[0_20px_45px_rgba(23,54,46,0.05)] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-mint/30 text-primary">
                    <MapPin className="h-5 w-5 text-accent-stone" />
                  </span>
                  <h3 className="font-label text-sm font-bold tracking-[0.12em] text-primary uppercase">
                    {point.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant/90">
                    {point.detail}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-surface-container/60 space-y-2 text-xs leading-relaxed text-on-surface-variant">
                  <p>📍 <strong>Dirección:</strong> {point.address}</p>
                  <p>🕒 <strong>Horarios:</strong> {point.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MODAL FLYER ZOOM (Premium Backdrop Blur) ─── */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 transition-all duration-300 animate-fade-in"
          onClick={() => setZoomedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <Image
              src={zoomedImage}
              alt="Flyer ampliado"
              width={1200}
              height={1600}
              unoptimized
              className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        </div>
      )}

      {/* ─── PANEL ADMINISTRADOR LATERAL (In-Context) ─── */}
      {isAdmin && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => {
              setIsAdminPanelOpen(false);
              closeForm();
            }}
            className={`fixed inset-0 z-40 bg-black/25 backdrop-blur-xs transition-opacity duration-300 ${
              isAdminPanelOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          />

          {/* Panel */}
          <aside
            className={`fixed inset-y-0 right-0 z-50 flex h-screen w-full max-w-[460px] flex-col border-l border-surface-container bg-[#fcfbfa] shadow-2xl transition-all duration-300 ease-out ${
              isAdminPanelOpen ? "translate-x-0 visible opacity-100" : "translate-x-full invisible opacity-0"
            }`}
          >
            {/* Cabecera */}
            <div className="flex items-center justify-between border-b border-surface-container/60 px-6 py-5 bg-[#f4ede4]/20">
              <h3 className="font-display text-xl font-medium text-primary">
                {isFormOpen ? (editingFair ? "Editar Feria" : "Nueva Feria") : "Gestionar Ferias"}
              </h3>
              <button
                onClick={() => {
                  if (isFormOpen) {
                    closeForm();
                  } else {
                    setIsAdminPanelOpen(false);
                  }
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-container text-primary hover:bg-[#f4ede4]/50 active:scale-95 transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Contenido Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {isFormOpen ? (
                /* Formulario Crear / Editar */
                <form onSubmit={handleSaveFair} className="space-y-5 pb-8">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-accent-stone">Título de la Feria</label>
                    <Input
                      required
                      placeholder="Ej. Feria de Diseño Natural"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-accent-stone">Tag / Categoría</label>
                    <Input
                      required
                      placeholder="Ej. Próxima fecha, Noviembre"
                      value={formTag}
                      onChange={(e) => setFormTag(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-accent-stone">Fecha y Días</label>
                    <Input
                      required
                      placeholder="Ej. Sábado 24 y Domingo 25 de Octubre"
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-accent-stone">Ubicación</label>
                    <Input
                      required
                      placeholder="Ej. Plaza Alemania, Palermo (CABA)"
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-accent-stone">Horario</label>
                    <Input
                      required
                      placeholder="Ej. 11:00 a 19:00 hs"
                      value={formHours}
                      onChange={(e) => setFormHours(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-accent-stone">Descripción</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Contanos un poco sobre el evento, promos, lanzamientos..."
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      className="w-full min-h-[100px] rounded-2xl border border-surface-container bg-white px-4 py-3 text-sm text-primary placeholder-on-surface-variant/40 focus:border-accent-stone focus:ring-0 focus:outline-none transition"
                    />
                  </div>

                  {/* Selector / Subida de Flyer */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="block text-xs font-bold uppercase tracking-wider text-accent-stone">Flyer / Imagen de la Feria</span>
                      <span className="text-[10px] text-accent-warm font-semibold">Recomendado</span>
                    </div>

                    {formImageUrl ? (
                      <div className="relative rounded-2xl overflow-hidden border border-surface-container bg-white p-2">
                        <Image
                          src={getFullImageUrl(formImageUrl)}
                          alt="Previsualización"
                          width={800}
                          height={440}
                          unoptimized
                          className="w-full h-44 object-cover rounded-xl"
                        />
                        <button
                          type="button"
                          onClick={() => setFormImageUrl(null)}
                          className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white rounded-full p-2 shadow-lg transition active:scale-90"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-accent-warm/25 hover:border-accent-warm/60 rounded-2xl cursor-pointer bg-white hover:bg-[#fbf9f6] transition duration-300">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                          {isUploading ? (
                            <>
                              <Loader2 className="h-8 w-8 animate-spin text-accent-warm mb-2" />
                              <p className="text-xs text-[#17362e] font-medium">Subiendo flyer...</p>
                            </>
                          ) : (
                            <>
                              <UploadCloud className="h-8 w-8 text-accent-warm/70 mb-2" />
                              <p className="text-xs text-[#17362e] font-semibold">Hacé clic para subir flyer</p>
                              <p className="text-[10px] text-on-surface-variant/60 mt-1">Soporta JPG, PNG, WEBP (Máx. 5MB)</p>
                            </>
                          )}
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleFileUpload}
                          disabled={isUploading}
                        />
                      </label>
                    )}
                    <p className="text-[10.5px] text-[#17362e]/70 leading-normal italic">
                      💡 Tip: Subir un flyer hará que la feria se destaque visualmente en la grilla principal con diseño de póster.
                    </p>
                  </div>

                  {/* Botones de acción formulario */}
                  <div className="pt-4 flex gap-3 border-t border-surface-container/60">
                    <Button
                      type="submit"
                      disabled={isUploading || createMutation.isPending || updateMutation.isPending}
                      className="flex-1 h-12 bg-accent-mint text-primary font-label text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-all duration-200"
                    >
                      {(createMutation.isPending || updateMutation.isPending) ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : editingFair ? (
                        "Guardar Cambios"
                      ) : (
                        "Crear Feria"
                      )}
                    </Button>
                    <Button
                      type="button"
                      onClick={closeForm}
                      className="flex-1 h-12 border border-surface-container bg-transparent text-primary hover:bg-[#f4ede4]/40 font-label text-xs font-bold uppercase tracking-wider"
                    >
                      Cancelar
                    </Button>
                  </div>
                </form>
              ) : (
                /* Listado de Ferias */
                <div className="space-y-4">
                  <button
                    onClick={openCreateForm}
                    className="w-full py-4.5 rounded-2xl border-2 border-dashed border-accent-warm/40 text-accent-warm font-semibold text-sm hover:border-accent-warm hover:bg-[#f8f2ea]/20 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Nueva Feria
                  </button>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-accent-stone pt-2">Ferias Agendadas</h4>

                    {fairs.length === 0 ? (
                      <p className="text-sm italic text-on-surface-variant text-center py-8">No hay ferias registradas.</p>
                    ) : (
                      fairs.map((f) => (
                        <div
                          key={f.id}
                          className="flex items-center justify-between p-4 rounded-2xl border border-surface-container bg-white shadow-xs"
                        >
                          <div className="space-y-1 max-w-[70%]">
                            <h5 className="font-semibold text-sm text-primary truncate">{f.title}</h5>
                            <p className="text-xs text-on-surface-variant/80 truncate">{f.date}</p>
                          </div>

                          <div className="flex gap-1">
                            <button
                              onClick={() => openEditForm(f)}
                              className="h-8 w-8 flex items-center justify-center rounded-full border border-surface-container text-primary hover:bg-[#f4ede4]/50 active:scale-95 transition cursor-pointer"
                              title="Editar"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteFair(f.id)}
                              className="h-8 w-8 flex items-center justify-center rounded-full border border-red-100 text-red-600 hover:bg-red-50 active:scale-95 transition cursor-pointer"
                              title="Eliminar"
                              disabled={f.id.startsWith("fallback-")}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </>
      )}
    </main>
  );
}
