import { useEffect, useState } from 'react';
import {
  Camera,
  ClipboardCheck,
  HeartHandshake,
  MessageCircle,
  Quote,
  Sprout,
  TreePine,
} from 'lucide-react';
import { useGranja } from '../context/GranjaContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const ICONS = {
  HeartHandshake,
  ClipboardCheck,
  TreePine,
};

function OfficialFarmAvatar({ nombre }) {
  return (
    <div
      role="img"
      aria-label={`Avatar oficial de ${nombre} en Granja Ovina La Flora`}
      className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#1B4332]/12 bg-gradient-to-b from-[#1B4332] via-[#234E3B] to-[#132F23] p-8 text-center text-[#FDFBF7] shadow-lg"
    >
      <div className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-[#FDFBF7]/18" />

      {/* Emblema / Avatar oficial de la granja */}
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#D4A373]/70 bg-[#FDFBF7]/10 shadow-inner">
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <circle cx="60" cy="44" r="18" fill="#F5EFE6" fillOpacity="0.92" />
          <path
            d="M28 98C31 77 44 68 60 68C76 68 89 77 92 98"
            fill="#F5EFE6"
            fillOpacity="0.92"
          />
          {/* Sombrero campesino estilizado */}
          <path d="M32 39C42 32 78 32 88 39" stroke="#D4A373" strokeWidth="5" strokeLinecap="round" />
          <path d="M43 35C45 22 75 22 77 35" fill="#D4A373" />
        </svg>
        <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1B4332] bg-[#40916C] text-[#FDFBF7]">
          <Sprout className="h-4 w-4" />
        </span>
      </div>

      <p className="mt-6 font-editorial text-xl font-semibold text-[#FDFBF7]">
        {nombre}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-widest text-[#D4A373]">
        Avatar oficial de la granja
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#FDFBF7]/20 bg-[#FDFBF7]/10 px-3.5 py-1.5 text-[11px] font-medium text-[#FDFBF7]/90">
        <Camera className="h-3.5 w-3.5 text-[#D4A373]" />
        Retrato real próximamente
      </span>
    </div>
  );
}

export default function AdminSection() {
  const { granjaData } = useGranja();
  const { administrador, identidad } = granjaData;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [administrador.fotoUrl]);

  const hasPhoto =
    typeof administrador.fotoUrl === 'string' &&
    administrador.fotoUrl.trim().length > 0 &&
    !imgError;

  return (
    <section id="administrador" className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-[#1B4332]/10 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          {/* Columna retrato / avatar */}
          <div className="lg:col-span-5">
            {hasPhoto ? (
              <div className="overflow-hidden rounded-3xl border border-[#1B4332]/12 bg-[#F5EFE6] shadow-md">
                <img
                  src={administrador.fotoUrl}
                  alt={administrador.fotoAlt}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            ) : (
              <OfficialFarmAvatar nombre={administrador.nombre} />
            )}
          </div>

          {/* Columna narrativa y pilares técnicos */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#F7EDE2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#8C5A2B]">
              {administrador.etiqueta}
            </span>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
              {administrador.titulo}
            </h2>

            <p className="mt-2 text-base font-semibold text-[#40916C]">
              {administrador.nombre} ·{' '}
              <span className="font-normal text-[#52605A]">{administrador.cargo}</span>
            </p>

            {/* Cita editorial */}
            <blockquote className="mt-5 rounded-2xl border-l-4 border-[#D4A373] bg-[#FDFBF7] px-5 py-4">
              <Quote className="mb-1.5 h-5 w-5 text-[#D4A373]" />
              <p className="font-editorial text-base italic leading-relaxed text-[#1B4332] sm:text-lg">
                {administrador.cita}
              </p>
            </blockquote>

            <p className="mt-5 text-sm leading-relaxed text-[#52605A] sm:text-base">
              {administrador.biografia}
            </p>

            {/* 3 Pilares */}
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {administrador.pilares.map((pilar) => {
                const IconComponent = ICONS[pilar.icono] || HeartHandshake;
                return (
                  <div
                    key={pilar.titulo}
                    className="rounded-2xl border border-[#1B4332]/10 bg-[#FDFBF7] p-4 transition-colors hover:border-[#40916C]/35"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9F3EE] text-[#1B4332]">
                      <IconComponent className="h-4.5 w-4.5 text-[#40916C]" />
                    </div>
                    <h3 className="mt-3 font-sans text-sm font-bold text-[#1B4332]">
                      {pilar.titulo}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52605A]">
                      {pilar.descripcion}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <a
                href={buildWhatsAppUrl(administrador.mensajeWhatsapp, identidad.whatsappNumero)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/20 bg-[#FDFBF7] px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-all hover:border-[#40916C] hover:bg-[#E9F3EE]"
              >
                <MessageCircle className="h-4 w-4 text-[#40916C]" />
                <span>Conversar con el administrador</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
