import { useMemo, useState } from 'react';
import { Bird, CalendarRange, Flower2, MapPin, Mountain } from 'lucide-react';
import { useGranja } from '../context/GranjaContext';
import SmartImage from './SmartImage';

const CATEGORY_ICON = {
  Paisajes: Mountain,
  'Flora y Flores': Flower2,
  'Avistamiento de Aves': Bird,
};

export default function BiodiversitySection() {
  const { granjaData } = useGranja();
  const { biodiversidad } = granjaData;
  const [filtroActivo, setFiltroActivo] = useState('Todo');

  const registrosFiltrados = useMemo(() => {
    if (filtroActivo === 'Todo') return biodiversidad.registros;
    return biodiversidad.registros.filter((reg) => reg.categoria === filtroActivo);
  }, [biodiversidad.registros, filtroActivo]);

  return (
    <section
      id="biodiversidad"
      className="border-y border-[#1B4332]/8 bg-[#E9F3EE]/45 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] shadow-2xs">
              <Bird className="h-3.5 w-3.5 text-[#40916C]" />
              {biodiversidad.etiqueta}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
              {biodiversidad.titulo}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52605A] sm:text-base">
              {biodiversidad.descripcion}
            </p>
          </div>

          {/* Filtros interactivos exactos */}
          <div
            role="tablist"
            aria-label="Filtrar galería de naturaleza y biodiversidad"
            className="flex flex-wrap gap-2"
          >
            {biodiversidad.filtros.map((filtro) => {
              const activo = filtroActivo === filtro;
              return (
                <button
                  key={filtro}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  onClick={() => setFiltroActivo(filtro)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    activo
                      ? 'bg-[#1B4332] text-[#FDFBF7] shadow-xs'
                      : 'border border-[#1B4332]/15 bg-[#FDFBF7] text-[#1F2937] hover:border-[#40916C] hover:text-[#1B4332]'
                  }`}
                >
                  {filtro}
                </button>
              );
            })}
          </div>
        </div>

        {/* Galería evolutiva */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {registrosFiltrados.map((registro) => {
            const IconCategoria = CATEGORY_ICON[registro.categoria] || Mountain;
            return (
              <article
                key={registro.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#1B4332]/10 bg-[#FDFBF7] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative">
                  <SmartImage
                    src={registro.fotoUrl}
                    alt={`${registro.especieOLugar} en Granja Ovina La Flora`}
                    variant={registro.ilustracion}
                    aspectClass="aspect-[4/3]"
                  />
                  <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7]/92 px-3 py-1 text-[11px] font-semibold text-[#1B4332] shadow-xs backdrop-blur-xs">
                    <IconCategoria className="h-3.5 w-3.5 text-[#40916C]" />
                    {registro.categoria}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-semibold text-[#1B4332]">
                    {registro.especieOLugar}
                  </h3>
                  {registro.nombreCientifico && (
                    <p className="mt-0.5 text-xs italic text-[#40916C]">
                      {registro.nombreCientifico}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#52605A]">
                    {registro.descripcion}
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-[#1B4332]/8 pt-4 text-xs">
                    <div className="flex items-start gap-2 text-[#1F2937]">
                      <CalendarRange className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A373]" />
                      <div>
                        <dt className="inline font-semibold text-[#1B4332]">
                          Temporada:{' '}
                        </dt>
                        <dd className="inline text-[#52605A]">
                          {registro.temporada}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-[#1F2937]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#40916C]" />
                      <div>
                        <dt className="inline font-semibold text-[#1B4332]">
                          Zona:{' '}
                        </dt>
                        <dd className="inline text-[#52605A]">
                          {registro.zonaFinca}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
