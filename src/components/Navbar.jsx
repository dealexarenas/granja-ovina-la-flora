import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Sprout, X } from 'lucide-react';
import { useGranja } from '../context/GranjaContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const { granjaData } = useGranja();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappGeneral = buildWhatsAppUrl(
    'Hola Granja Ovina La Flora, me gustaría recibir información sobre sus productos y visitas.',
    granjaData.identidad.whatsappNumero
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuAbierto
          ? 'border-b border-[#1B4332]/10 bg-[#FDFBF7]/95 shadow-sm backdrop-blur-md'
          : 'bg-[#FDFBF7]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Marca */}
        <a
          href="#inicio"
          className="flex items-center gap-3 group focus:outline-none"
          onClick={() => setMenuAbierto(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FDFBF7] shadow-xs transition-transform duration-200 group-hover:scale-105">
            <Sprout className="h-5 w-5 text-[#D4A373]" />
          </span>
          <div className="leading-tight">
            <span className="block font-editorial text-base font-semibold tracking-tight text-[#1B4332] sm:text-lg">
              {granjaData.identidad.nombre}
            </span>
            <span className="hidden text-[11px] font-medium text-[#52605A] sm:block">
              Colombia · Agroturismo Educativo
            </span>
          </div>
        </a>

        {/* Navegación escritorio */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {granjaData.navegacion.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#1F2937] transition-colors hover:bg-[#E9F3EE] hover:text-[#1B4332]"
            >
              {item.etiqueta}
            </a>
          ))}
        </nav>

        {/* CTA escritorio + Botón menú móvil */}
        <div className="flex items-center gap-2.5">
          <a
            href={whatsappGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#1B4332] px-4 py-2 text-sm font-semibold text-[#FDFBF7] shadow-xs transition-all hover:bg-[#40916C] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú de navegación'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] text-[#1B4332] transition-colors hover:bg-[#E9F3EE] lg:hidden"
          >
            {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {menuAbierto && (
        <div className="border-t border-[#1B4332]/10 bg-[#FDFBF7] px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {granjaData.navegacion.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuAbierto(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#1F2937] transition-colors hover:bg-[#E9F3EE] hover:text-[#1B4332]"
              >
                {item.etiqueta}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-[#1B4332]/10 pt-4">
            <a
              href={whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuAbierto(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#40916C]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
