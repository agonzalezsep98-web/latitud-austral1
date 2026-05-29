"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Bell,
  Bike,
  Bookmark,
  CalendarDays,
  ChevronRight,
  Cloud,
  CloudRain,
  Compass,
  Gauge,
  MapPin,
  Mountain,
  Navigation,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Upload,
  Users,
} from "lucide-react";

const sidebarItems = [
  { icon: Compass, label: "Explorar", active: true },
  { icon: Navigation, label: "Rutas" },
  { icon: Users, label: "Comunidad" },
  { icon: Bookmark, label: "Guardadas" },
  { icon: CalendarDays, label: "Planificar" },
  { icon: Settings, label: "Ajustes" },
];

const stats = [
  { icon: Mountain, value: "1.248", label: "Rutas curadas", hint: "En todo el mundo" },
  { icon: Users, value: "2.386", label: "Riders activos", hint: "En la comunidad" },
  { icon: Bike, value: "186", label: "Rutas guardadas", hint: "Tus favoritas" },
  { icon: MapPin, value: "54", label: "Paises explorados", hint: "Y contando" },
];

const routes = [
  {
    tag: "Epica",
    title: "Carretera Austral",
    place: "Coyhaique, Chile",
    distance: "126 km",
    gain: "2.340 m",
    level: "Dificil",
    image: "/images/hero-patagonia.png",
  },
  {
    tag: "Gravel",
    title: "Villa O'Higgins Loop",
    place: "O'Higgins, Chile",
    distance: "84 km",
    gain: "1.240 m",
    level: "Media",
    image: "/images/latitud-hero.png",
  },
  {
    tag: "Aventura",
    title: "Paso Mayer",
    place: "Tierra del Fuego",
    distance: "72 km",
    gain: "890 m",
    level: "Media",
    image: "/images/hero-patagonia.png",
  },
  {
    tag: "Epica",
    title: "Torres del Paine",
    place: "Magallanes, Chile",
    distance: "112 km",
    gain: "1.980 m",
    level: "Dificil",
    image: "/images/latitud-hero.png",
  },
];

const activity = [
  { name: "Diego completo Carretera Austral", time: "Hace 2 horas" },
  { name: "Maria guardo Villa O'Higgins Loop", time: "Hace 5 horas" },
];

const forecast = [
  { day: "Jue", icon: CloudRain, high: "11", low: "6" },
  { day: "Vie", icon: Cloud, high: "12", low: "7" },
  { day: "Sab", icon: Sun, high: "14", low: "8" },
  { day: "Dom", icon: CloudRain, high: "10", low: "5" },
  { day: "Lun", icon: Cloud, high: "12", low: "6" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07090d] text-bone">
      <div className="mx-auto grid min-h-screen max-w-[1480px] grid-cols-1 border-x border-white/5 lg:grid-cols-[196px_1fr]">
        <Sidebar />

        <section className="min-w-0 bg-[radial-gradient(circle_at_70%_0%,rgba(117,76,219,0.16),transparent_28%),#080b10]">
          <Topbar />

          <div className="space-y-4 px-3 pb-4 pt-3 sm:px-5 lg:px-6">
            <Hero />
            <StatsStrip />
            <FeaturedRoutes />

            <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
              <CommunityPanel />
              <WeatherPanel />
            </div>

            <Newsletter />
          </div>
        </section>
      </div>
    </main>
  );
}

function Sidebar() {
  return (
    <aside className="hidden border-r border-white/6 bg-[#06080c] lg:flex lg:flex-col">
      <div className="px-6 py-7">
        <a className="block" href="#">
          <img
            alt="Latitud Austral"
            className="h-auto w-32"
            src="/images/latitud-austral-logo.svg"
          />
          <span className="mt-2 block text-[9px] font-semibold uppercase tracking-[0.2em] text-white/42">
            Cycling apparel
          </span>
        </a>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-4">
        {sidebarItems.map((item) => (
          <a
            className={`flex h-12 items-center gap-3 rounded-lg px-4 text-sm transition ${
              item.active
                ? "bg-white/[0.07] text-white shadow-[inset_3px_0_0_#7c4dff]"
                : "text-white/55 hover:bg-white/[0.05] hover:text-white"
            }`}
            href="#"
            key={item.label}
          >
            <item.icon size={18} strokeWidth={1.7} />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="border-t border-white/6 p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-[url('/images/jersey-front.png')] bg-cover bg-center ring-1 ring-white/15" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Rodrigo</p>
            <p className="text-xs text-white/45">Explorador</p>
          </div>
          <ChevronRight className="ml-auto text-white/35" size={16} />
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[#080b10]/82 px-3 py-3 backdrop-blur-xl sm:px-5 lg:px-6">
      <div className="flex items-center gap-3">
        <a className="flex items-center gap-2 lg:hidden" href="#">
          <img
            alt="Latitud Austral"
            className="h-10 w-auto"
            src="/images/latitud-austral-logo.svg"
          />
        </a>

        <label className="hidden h-11 w-full max-w-[310px] items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] px-4 text-sm text-white/42 md:flex">
          <Search size={16} />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/35"
            placeholder="Buscar rutas, lugares, riders..."
            type="search"
          />
          <span className="h-5 border-l border-white/10" />
          <Search size={14} />
        </label>

        <div className="ml-auto flex items-center gap-2">
          <button
            aria-label="Notifications"
            className="grid h-10 w-10 place-items-center rounded-lg text-white/72 transition hover:bg-white/7 hover:text-white"
            type="button"
          >
            <Bell size={18} />
          </button>
          <a
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#7c4dff] px-4 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(124,77,255,0.24)] transition hover:bg-[#8e66ff]"
            href="/upload"
          >
            <Upload size={16} />
            <span className="hidden sm:inline">Subir ruta</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <motion.section
      animate="show"
      className="relative min-h-[310px] overflow-hidden rounded-lg border border-white/8 bg-[#11151d] shadow-[0_24px_80px_rgba(0,0,0,0.38)]"
      initial="hidden"
      transition={{ duration: 0.55 }}
      variants={fadeUp}
    >
      <div className="absolute inset-0 bg-[url('/images/hero-patagonia.png')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,11,16,0.97)_0%,rgba(8,11,16,0.78)_34%,rgba(8,11,16,0.18)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11151d] to-transparent" />
      <div className="relative z-10 flex min-h-[310px] max-w-3xl flex-col justify-center px-5 py-10 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#a980ff]">
          Nacidos al fin del mundo
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-5xl font-bold leading-[0.93] tracking-[-0.02em] sm:text-6xl">
          Born at the end of the world.
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-white/72 sm:text-base">
              Plataforma premium para ciclistas que buscan rutas epicas,
              condiciones reales y la mejor comunidad del mundo.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#7c4dff] px-5 text-sm font-semibold text-white transition hover:bg-[#8e66ff]"
            href="#routes"
          >
            Explorar rutas
            <ChevronRight size={16} />
          </a>
          <a
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/14 bg-black/20 px-5 text-sm font-semibold text-white/84 transition hover:border-white/30 hover:bg-white/8"
            href="#planning"
          >
            Planificar aventura
            <CalendarDays size={16} />
          </a>
        </div>
      </div>
    </motion.section>
  );
}

function StatsStrip() {
  return (
    <motion.section
      animate="show"
      className="grid gap-3 rounded-lg border border-white/8 bg-[#0d1118]/92 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.24)] sm:grid-cols-2 xl:grid-cols-4"
      initial="hidden"
      transition={{ delay: 0.08, staggerChildren: 0.05 }}
      variants={{ hidden: {}, show: {} }}
    >
      {stats.map((stat) => (
        <motion.article
          className="flex items-center gap-4 rounded-lg px-3 py-2 transition hover:bg-white/[0.04]"
          key={stat.label}
          variants={fadeUp}
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-[#a980ff]">
            <stat.icon size={22} strokeWidth={1.7} />
          </span>
          <div>
            <p className="font-display text-xl font-bold">{stat.value}</p>
            <p className="text-xs font-semibold text-white/82">{stat.label}</p>
            <p className="text-xs text-white/36">{stat.hint}</p>
          </div>
        </motion.article>
      ))}
    </motion.section>
  );
}

function FeaturedRoutes() {
  return (
    <DashboardPanel
      action="Ver todas"
      eyebrow="Rutas destacadas"
      id="routes"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {routes.map((route, index) => (
          <motion.article
            className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] transition hover:-translate-y-1 hover:border-[#7c4dff]/60 hover:bg-white/[0.055]"
            initial={{ opacity: 0, y: 12 }}
            key={route.title}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="relative h-36 overflow-hidden">
              <img
                alt={route.title}
                className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                src={route.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1118] via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-md bg-[#7c4dff] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em]">
                {route.tag}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-display text-lg font-bold leading-tight">{route.title}</h3>
              <p className="mt-1 text-sm text-white/58">{route.place}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-white/54">
                <span>{route.distance}</span>
                <span>{route.gain}</span>
                <span>{route.level}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </DashboardPanel>
  );
}

function CommunityPanel() {
  return (
    <DashboardPanel action="Ver todo" eyebrow="Comunidad" id="community">
      <div className="grid gap-3 md:grid-cols-[1fr_1.05fr]">
        <div className="space-y-3">
          {activity.map((item) => (
            <div className="flex items-center gap-3" key={item.name}>
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#7c4dff]/18 text-[#a980ff]">
              <Users size={18} />
            </div>
              <div>
                <p className="text-sm text-white/80">{item.name}</p>
                <p className="text-xs text-white/36">{item.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#7c4dff]/18 text-[#a980ff]">
            <Shield size={21} />
          </span>
          <h3 className="mt-4 font-display text-lg font-bold">Unete a la comunidad</h3>
          <p className="mt-2 text-sm leading-6 text-white/52">
            Comparte rutas, fotos y experiencias con ciclistas de todo el mundo.
          </p>
          <a
            className="mt-4 inline-flex h-10 items-center rounded-lg border border-white/12 px-4 text-sm font-semibold text-white/80 transition hover:border-[#7c4dff]/60 hover:text-white"
            href="/upload"
          >
            Explorar comunidad
          </a>
        </div>
      </div>
    </DashboardPanel>
  );
}

function WeatherPanel() {
  return (
    <DashboardPanel action="Ver pronostico completo" eyebrow="Clima y planificacion" id="planning">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <p className="text-sm font-semibold">Wicklow Mountains, Ireland</p>
          <div className="mt-5 flex items-center gap-4">
            <CloudRain className="text-white/58" size={48} fill="currentColor" />
            <div>
              <p className="font-display text-4xl font-bold">11°C</p>
              <p className="text-sm text-white/46">Light rain / soft wind</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2 border-l border-white/8 pl-4">
          {forecast.map((day) => (
            <div className="rounded-lg p-2 text-center transition hover:bg-white/[0.05]" key={day.day}>
              <p className="text-xs text-white/42">{day.day}</p>
              <day.icon className="mx-auto mt-4 text-white/66" size={22} />
              <p className="mt-4 text-sm font-semibold">{day.high}°</p>
              <p className="text-xs text-white/38">{day.low}°</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardPanel>
  );
}

function Newsletter() {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-white/8 bg-[#0d1118] p-4 shadow-[0_18px_60px_rgba(0,0,0,0.24)] md:flex-row md:items-center">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#7c4dff]">
        <Sparkles size={21} />
      </span>
      <div>
        <h3 className="font-display text-lg font-bold">No te pierdas nuevas rutas epicas</h3>
        <p className="text-sm text-white/46">Recibe las mejores rutas y aventuras en tu email.</p>
      </div>
      <form className="ml-auto flex w-full gap-2 md:max-w-md">
        <input
          className="h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-white/[0.035] px-4 text-sm outline-none placeholder:text-white/32 focus:border-[#7c4dff]/70"
          placeholder="Tu email"
          type="email"
        />
        <button className="h-11 rounded-lg bg-[#7c4dff] px-5 text-sm font-semibold transition hover:bg-[#8e66ff]" type="button">
          Suscribirme
        </button>
      </form>
    </section>
  );
}

function DashboardPanel({
  action,
  children,
  eyebrow,
  id,
}: {
  action: string;
  children: React.ReactNode;
  eyebrow: string;
  id?: string;
}) {
  return (
    <section
      className="rounded-lg border border-white/8 bg-[#0d1118]/92 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.24)]"
      id={id}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-bold">{eyebrow}</h2>
        <a className="text-xs font-semibold text-[#a980ff] transition hover:text-white" href="#">
          {action}
        </a>
      </div>
      {children}
    </section>
  );
}
