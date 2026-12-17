import { useMemo, useState } from 'react';
import {
  BadgeCheck,
  CalendarClock,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useGranja } from '../context/GranjaContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SmartImage from './SmartImage';

const STATUS_STYLES = {
  sage: 'bg-[#E9F3EE] text-[#1B4332] border-[#40916C]/30',
  forest: 'bg-[#1B4332] text-[#FDFBF7] border-[#1B4332]',
  earth: 'bg-[#F7EDE2] text-[#7C4D22] border-[#D4A373]/50',
};

export default function CatalogSection() {
  const { granjaData } = useGranja();
  const { catalogo, identidad } = granjaData;
  const [filtroActivo, setFiltroActivo] = useState('Todos');

  const coincideFiltro = (item, filtro) => {
    if (filtro === 'Todos') return true;
    if (filtro === 'Productos') {
      return item.tipo === 'producto' || item.categoria === 'Productos';
    }
    return item.tipo !== 'producto' && item.categoria === filtro;
  };

  const itemsFiltrados = useMemo(() => {
    return catalogo.items.filter((item) => coincideFiltro(item, filtroActivo));
  }, [catalogo.items, filtroActivo]);

  const contarPorFiltro = (filtro) => {
    return catalogo.items.filter((item) => coincideFiltro(item, filtro)).length;
  };

  return (
    <section
      id="catalogo"
      className="border-y border-[#1B4332]/8 bg-[#F5EFE6]/55 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F3EE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
            <Sparkles className="h-3.5 w-3.5 text-[#40916C]" />
            {catalogo.etiqueta}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
            {catalogo.titulo}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52605A] sm:text-base">
            {catalogo.descripcion}
          </p>
        </div>

        {/* Filtros interactivos */}
        <div
          role="tablist"
          aria-label="Filtrar catálogo de la granja"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {catalogo.filtros.map((filtro) => {
            const activo = filtroActivo === filtro;
            return (
              <button
                key={filtro}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setFiltroActivo(filtro)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  activo
                    ? 'bg-[#1B4332] text-[#FDFBF7] shadow-sm'
                    : 'border border-[#1B4332]/15 bg-[#FDFBF7] text-[#1F2937] hover:border-[#40916C] hover:bg-[#E9F3EE]/60 hover:text-[#1B4332]'
                }`}
              >
                <span>{filtro}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    activo
                      ? 'bg-[#FDFBF7]/18 text-[#FDFBF7]'
                      : 'bg-[#F5EFE6] text-[#52605A]'
                  }`}
                >
                  {contarPorFiltro(filtro)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid de fichas */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {itemsFiltrados.map((item) => {
            const esProducto = item.tipo === 'producto';
            const badgeStyle =
              STATUS_STYLES[item.varianteEstado] || STATUS_STYLES.sage;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#1B4332]/10 bg-[#FDFBF7] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#40916C]/35 hover:shadow-md"
              >
                {/* Imagen inteligente */}
                <div className="relative">
                  <SmartImage
                    src={item.fotoUrl}
                    alt={`${item.nombre} — ${item.codigo}`}
                    variant={item.ilustracion}
                    aspectClass="aspect-[4/3]"
                  />

                  {/* Etiquetas flotantes superiores */}
                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FDFBF7]/92 px-2.5 py-1 text-[11px] font-semibold text-[#1B4332] shadow-xs backdrop-blur-xs">
                      {esProducto ? (
                        <ShoppingBag className="h-3 w-3 text-[#D4A373]" />
                      ) : (
                        <Tag className="h-3 w-3 text-[#40916C]" />
                      )}
                      {item.categoria}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-xs ${badgeStyle}`}
                    >
                      <BadgeCheck className="h-3 w-3" />
                      {item.estado}
                    </span>
                  </div>
                </div>

                {/* Contenido de ficha */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#40916C]">
                    {item.codigo}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#1B4332]">
                    {item.nombre}
                  </h3>

                  {/* Metadatos técnicos */}
                  {(item.edadAproximada || item.precioReferencia) && (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#52605A]">
                      {item.edadAproximada && (
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5EFE6] px-2.5 py-1 font-medium text-[#1F2937]">
                          <CalendarClock className="h-3.5 w-3.5 text-[#40916C]" />
                          {item.edadAproximada}
                        </span>
                      )}
                      {item.precioReferencia && (
                        <span className="inline-flex items-center rounded-lg bg-[#E9F3EE]/70 px-2.5 py-1 font-medium text-[#1B4332]">
                          {item.precioReferencia}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#52605A]">
                    {item.descripcionTecnica}
                  </p>

                  {/* Botón WhatsApp prellenado */}
                  <div className="mt-5 pt-4 border-t border-[#1B4332]/8">
                    <a
                      href={buildWhatsAppUrl(item.mensajeWhatsapp, identidad.whatsappNumero)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                        esProducto
                          ? 'bg-[#1B4332] text-[#FDFBF7] shadow-xs hover:bg-[#40916C]'
                          : 'border border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#40916C] hover:bg-[#E9F3EE]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {esProducto
                          ? 'Consultar pedido por WhatsApp'
                          : 'Consultar ficha por WhatsApp'}
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
