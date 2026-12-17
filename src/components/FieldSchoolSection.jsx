import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  GraduationCap,
  Play,
  Sparkles,
} from 'lucide-react';
import { useGranja } from '../context/GranjaContext';

const PLATFORM_STYLES = {
  'YouTube Shorts': 'bg-[#FDFBF7]/15 text-[#FDFBF7] border-[#FDFBF7]/25',
  TikTok: 'bg-[#FDFBF7]/15 text-[#FDFBF7] border-[#FDFBF7]/25',
  'Facebook Reels': 'bg-[#FDFBF7]/15 text-[#FDFBF7] border-[#FDFBF7]/25',
};

function VerticalVideoFrame({ capsula }) {
  const hasEmbed =
    typeof capsula.embedUrl === 'string' && capsula.embedUrl.trim().length > 0;
  const hasCoverPhoto =
    typeof capsula.fotoUrl === 'string' && capsula.fotoUrl.trim().length > 0;

  return (
    <div className="mx-auto w-full max-w-[270px] overflow-hidden rounded-[1.75rem] border border-[#1B4332]/15 bg-[#132F23] shadow-md">
      <div className="relative aspect-[9/16] w-full">
        {hasEmbed ? (
          <iframe
            src={capsula.embedUrl}
            title={capsula.titulo}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between bg-hero-pattern p-5 text-[#FDFBF7]">
            {hasCoverPhoto && (
              <>
                <img
                  src={capsula.fotoUrl}
                  alt={capsula.titulo}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#132F23]/75 via-[#132F23]/45 to-[#132F23]/90" />
              </>
            )}

            {/* Barra superior tipo formato vertical */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide backdrop-blur-xs ${
                  PLATFORM_STYLES[capsula.plataforma] || PLATFORM_STYLES['YouTube Shorts']
                }`}
              >
                {capsula.plataforma}
              </span>
              <span className="rounded-full bg-[#132F23]/65 px-2 py-0.5 text-[10px] font-semibold text-[#D4A373]">
                9:16 · {capsula.duracionVideo}
              </span>
            </div>

            {/* Centro interactivo con botón visual */}
            <div className="relative z-10 my-auto flex flex-col items-center text-center">
              <a
                href={capsula.enlaceExterno}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver canal en ${capsula.plataforma} para ${capsula.titulo}`}
                className="group/play flex h-16 w-16 items-center justify-center rounded-full border border-[#FDFBF7]/30 bg-[#FDFBF7]/15 text-[#FDFBF7] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#40916C]"
              >
                <Play className="ml-0.5 h-7 w-7 fill-current" />
              </a>
              <span className="mt-4 inline-flex items-center rounded-full bg-[#D4A373]/20 px-3 py-1 text-[11px] font-semibold text-[#F7EDE2]">
                {capsula.especie}
              </span>
              <p className="mt-2.5 font-editorial text-base font-medium leading-snug text-[#FDFBF7]">
                {capsula.titulo}
              </p>
            </div>

            {/* Pie del marco listo para incrustar */}
            <div className="relative z-10 rounded-xl border border-[#FDFBF7]/15 bg-[#132F23]/65 p-2.5 text-center backdrop-blur-xs">
              <p className="text-[11px] font-medium text-[#FDFBF7]/85">
                Espacio 9:16 listo para incrustar video real
              </p>
              <a
                href={capsula.enlaceExterno}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#D4A373] hover:underline"
              >
                <span>Ver en {capsula.plataforma}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function FieldSchoolSection() {
  const { granjaData } = useGranja();
  const { escuelaDeCampo } = granjaData;
  const [fichaExpandida, setFichaExpandida] = useState(
    escuelaDeCampo.capsulas[0]?.id || null
  );

  const toggleFicha = (id) => {
    setFichaExpandida((prev) => (prev === id ? null : id));
  };

  return (
    <section id="escuela" className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F3EE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
            <GraduationCap className="h-3.5 w-3.5 text-[#40916C]" />
            {escuelaDeCampo.etiqueta}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
            {escuelaDeCampo.titulo}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52605A] sm:text-base">
            {escuelaDeCampo.descripcion}
          </p>
        </div>

        {/* Grid de cápsulas verticales + fichas de 1 minuto */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {escuelaDeCampo.capsulas.map((capsula) => {
            const abierta = fichaExpandida === capsula.id;

            return (
              <article
                key={capsula.id}
                className="flex flex-col rounded-3xl border border-[#1B4332]/10 bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6"
              >
                {/* Video vertical 9:16 */}
                <VerticalVideoFrame capsula={capsula} />

                {/* Ficha de lectura rápida de 1 minuto */}
                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EDE2] px-3 py-1 font-semibold text-[#8C5A2B]">
                      <BookOpen className="h-3.5 w-3.5 text-[#D4A373]" />
                      Ficha rápida · {capsula.especie}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#52605A]">
                      <Clock className="h-3.5 w-3.5 text-[#40916C]" />
                      Lectura {capsula.tiempoLectura}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-[#1B4332]">
                    {capsula.titulo}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#52605A]">
                    {capsula.resumenFicha}
                  </p>

                  {/* Botón desplegable para los puntos clave de la ficha */}
                  {(capsula.puntosClave?.length > 0 || capsula.datoPractico) && (
                    <div className="mt-4 pt-4 border-t border-[#1B4332]/8">
                      <button
                        type="button"
                        onClick={() => toggleFicha(capsula.id)}
                        aria-expanded={abierta}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 text-left text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#E9F3EE]"
                      >
                        <span>
                          {abierta
                            ? 'Ocultar puntos clave de la ficha'
                            : 'Leer puntos clave (1 min)'}
                        </span>
                        {abierta ? (
                          <ChevronUp className="h-4 w-4 text-[#40916C]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[#40916C]" />
                        )}
                      </button>

                      {abierta && (
                        <div className="mt-3 space-y-3 rounded-2xl bg-[#FDFBF7] p-4">
                          {capsula.puntosClave?.length > 0 && (
                            <ul className="space-y-2">
                              {capsula.puntosClave.map((punto) => (
                                <li
                                  key={punto}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-[#1F2937]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#40916C]" />
                                  <span>{punto}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {capsula.datoPractico && (
                            <div className="rounded-xl border border-[#40916C]/20 bg-[#E9F3EE]/70 p-3 text-xs text-[#1B4332]">
                              <p className="flex items-center gap-1.5 font-semibold">
                                <Sparkles className="h-3.5 w-3.5 text-[#40916C]" />
                                En La Flora:
                              </p>
                              <p className="mt-1 leading-relaxed text-[#1F2937]">
                                {capsula.datoPractico}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
