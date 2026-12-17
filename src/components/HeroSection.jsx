import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Camera, Leaf, MapPin } from 'lucide-react';
import { useGranja } from '../context/GranjaContext';

function HeroPanoramicFallback({ pieFoto }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-hero-pattern text-[#FDFBF7]">
      {/* Ilustración panorámica orgánica de montaña y pradera */}
      <svg
        viewBox="0 0 1200 560"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sunGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4A373" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D4A373" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D6A4F" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1B4332" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#40916C" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#1B4332" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#52B788" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#132F23" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Brillo de amanecer andino */}
        <circle cx="940" cy="128" r="150" fill="url(#sunGlow)" />
        <circle cx="940" cy="128" r="36" fill="#FDFBF7" opacity="0.18" />

        {/* Cordilleras lejanas */}
        <path
          d="M0 320 C160 220 310 230 480 285 C650 340 800 185 980 230 C1080 255 1145 240 1200 220 L1200 560 L0 560 Z"
          fill="url(#hillBack)"
        />
        {/* Praderas intermedias */}
        <path
          d="M0 375 C210 310 410 355 620 320 C820 286 980 325 1200 290 L1200 560 L0 560 Z"
          fill="url(#hillMid)"
        />
        {/* Primer plano de pastoreo */}
        <path
          d="M0 440 C260 390 520 430 780 392 C950 368 1090 392 1200 375 L1200 560 L0 560 Z"
          fill="url(#hillFront)"
        />

        {/* Silueta sutil de cerca y aprisco */}
        <g stroke="#FDFBF7" strokeOpacity="0.22" strokeWidth="2">
          <path d="M120 422 L285 410" />
          <path d="M120 432 L285 420" />
          <path d="M140 414 V440 M180 411 V438 M220 408 V435 M260 405 V432" />
          {/* Aprisco estilizado */}
          <path d="M782 372 L835 344 L888 372" strokeWidth="2.4" fill="none" />
          <rect x="795" y="372" width="80" height="32" rx="2" fill="#132F23" fillOpacity="0.45" />
        </g>

        {/* Siluetas suaves de ovejas pastando */}
        <g fill="#FDFBF7" fillOpacity="0.72">
          <ellipse cx="420" cy="422" rx="16" ry="10" />
          <circle cx="436" cy="419" r="5" />
          <ellipse cx="470" cy="430" rx="14" ry="9" />
          <circle cx="484" cy="428" r="4.5" />
          <ellipse cx="520" cy="420" rx="15" ry="9.5" />
          <circle cx="534" cy="417" r="4.8" />
        </g>

        {/* Aves en vuelo */}
        <g stroke="#FDFBF7" strokeOpacity="0.42" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M295 162 Q304 152 313 162 Q322 152 331 162" />
          <path d="M352 192 Q359 185 366 192 Q373 185 380 192" />
          <path d="M740 144 Q748 136 756 144 Q764 136 772 144" />
        </g>
      </svg>

      {/* Etiqueta sutil para reemplazo fotográfico */}
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#FDFBF7]/15 bg-[#132F23]/65 px-4 py-2.5 text-xs text-[#FDFBF7]/90 backdrop-blur-md sm:inset-x-6 sm:bottom-5">
        <span className="inline-flex items-center gap-2 font-medium">
          <MapPin className="h-3.5 w-3.5 text-[#D4A373]" />
          {pieFoto}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7]/12 px-2.5 py-1 text-[11px] font-semibold text-[#FDFBF7]">
          <Camera className="h-3.5 w-3.5 text-[#D4A373]" />
          Espacio listo para foto panorámica real
        </span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { granjaData } = useGranja();
  const { hero, identidad } = granjaData;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [hero.fotoPanoramicaUrl]);

  const hasHeroPhoto =
    typeof hero.fotoPanoramicaUrl === 'string' &&
    hero.fotoPanoramicaUrl.trim().length > 0 &&
    !imgError;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-25 pb-16 sm:pt-28 sm:pb-22 lg:pt-30 lg:pb-24"
    >
      {/* Fondo cálido decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-gradient-to-b from-[#E9F3EE]/65 via-[#FDFBF7] to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Imagen panorámica principal de portada ARRIBA */}
        <div className="overflow-hidden rounded-3xl border border-[#1B4332]/12 bg-[#1B4332] shadow-xl shadow-[#1B4332]/10">
          <div className="aspect-[21/10] w-full">
            {hasHeroPhoto ? (
              <div className="relative h-full w-full">
                <img
                  src={hero.fotoPanoramicaUrl}
                  alt={hero.fotoPanoramicaAlt}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
                {hero.pieFotoPanoramica && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132F23]/80 via-[#132F23]/25 to-transparent px-5 py-3.5 text-xs font-medium text-[#FDFBF7] sm:px-6 sm:py-4">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#D4A373]" />
                      {hero.pieFotoPanoramica}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <HeroPanoramicFallback pieFoto={hero.pieFotoPanoramica} />
            )}
          </div>
        </div>

        {/* 2. Presentación y descripción de la granja ABAJO */}
        <div className="mx-auto mt-8 max-w-3xl text-center sm:mt-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#40916C]/25 bg-[#E9F3EE] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#1B4332]">
            <Leaf className="h-3.5 w-3.5 text-[#40916C]" />
            <span>{hero.etiquetaSuperior}</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#1B4332] sm:text-5xl lg:text-6xl">
            {hero.titulo}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#52605A] sm:text-lg lg:text-xl">
            {hero.subtitulo}
          </p>

          {/* Dos botones principales obligatorios */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={hero.ctaPrimario.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#40916C] hover:shadow-md sm:w-auto sm:text-base"
            >
              <span>{hero.ctaPrimario.texto}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={hero.ctaSecundario.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B4332]/20 bg-[#FDFBF7] px-7 py-3.5 text-sm font-semibold text-[#1B4332] shadow-xs transition-all hover:border-[#40916C] hover:bg-[#E9F3EE]/70 sm:w-auto sm:text-base"
            >
              <CalendarDays className="h-4 w-4 text-[#40916C]" />
              <span>{hero.ctaSecundario.texto}</span>
            </a>
          </div>

          <p className="mt-4 text-xs font-medium text-[#52605A]">
            {identidad.ubicacion} · {identidad.altitud}
          </p>
        </div>

        {/* 3. Franja de pilares rápidos */}
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
          {hero.indicadores.map((item) => (
            <div
              key={item.valor}
              className="rounded-2xl border border-[#1B4332]/10 bg-white/80 px-5 py-4 text-center shadow-xs sm:text-left"
            >
              <p className="font-editorial text-lg font-semibold text-[#1B4332]">
                {item.valor}
              </p>
              <p className="mt-1 text-sm text-[#52605A]">{item.etiqueta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
