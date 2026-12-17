import {
  Clock,
  ExternalLink,
  Lock,
  MapPin,
  MessageCircle,
  PlaySquare,
  Share2,
  Sprout,
  Video,
} from 'lucide-react';
import { useGranja } from '../context/GranjaContext';
import { isModifiedClick, navigateTo } from '../utils/navigation';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function SocialIcon({ id }) {
  switch (id) {
    case 'facebook':
      return <Share2 className="h-4.5 w-4.5" />;
    case 'tiktok':
      return <Video className="h-4.5 w-4.5" />;
    case 'youtube':
    default:
      return <PlaySquare className="h-4.5 w-4.5" />;
  }
}

export default function Footer() {
  const { granjaData } = useGranja();
  const { identidad, redesSociales, navegacion, footer } = granjaData;
  const year = new Date().getFullYear();

  const whatsappDirecto = buildWhatsAppUrl(
    'Hola Granja Ovina La Flora, vengo desde la página web y me gustaría ponerme en contacto.',
    identidad.whatsappNumero
  );

  return (
    <footer className="bg-[#132F23] text-[#FDFBF7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Identidad */}
          <div className="lg:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B4332] ring-1 ring-[#FDFBF7]/15">
                <Sprout className="h-5 w-5 text-[#D4A373]" />
              </span>
              <div>
                <span className="block font-editorial text-xl font-semibold text-[#FDFBF7]">
                  {identidad.nombre}
                </span>
                <span className="block text-xs text-[#FDFBF7]/70">
                  {identidad.lemaCorto}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FDFBF7]/80">
              {footer.descripcion}
            </p>

            <div className="mt-5 space-y-2 text-xs text-[#FDFBF7]/80">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#D4A373]" />
                <span>{identidad.ubicacion}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#40916C]" />
                <span>{identidad.horarioVisitas}</span>
              </p>
            </div>
          </div>

          {/* Navegación rápida */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#D4A373]">
              Explorar la granja
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navegacion.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-[#FDFBF7]/80 transition-colors hover:text-[#FDFBF7]"
                  >
                    {item.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes sociales y WhatsApp directo */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#D4A373]">
              Comunidad y Contacto Directo
            </h3>

            <div className="mt-4 space-y-2.5">
              {redesSociales.map((red) => (
                <a
                  key={red.id}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#FDFBF7]/12 bg-[#1B4332]/70 px-4 py-3 transition-all hover:border-[#D4A373]/50 hover:bg-[#1B4332]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDFBF7]/10 text-[#D4A373]">
                      <SocialIcon id={red.id} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#FDFBF7]">
                        {red.nombre}
                      </p>
                      <p className="text-xs text-[#FDFBF7]/70">{red.usuario}</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#FDFBF7]/50 transition-colors group-hover:text-[#D4A373]" />
                </a>
              ))}

              <a
                href={whatsappDirecto}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#40916C] px-4 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#4FA67E]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>WhatsApp Directo · {identidad.whatsappVisible}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FDFBF7]/12 pt-6 text-xs text-[#FDFBF7]/65 sm:flex-row">
          <p>
            © {year} {footer.notaDerechos}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <p>Crianza responsable · Agroturismo educativo en Colombia</p>
            <span aria-hidden="true" className="text-[#FDFBF7]/25">
              ·
            </span>
            <a
              href="/admin"
              onClick={(event) => {
                if (isModifiedClick(event)) return;
                event.preventDefault();
                navigateTo('/admin');
              }}
              className="inline-flex items-center gap-1 text-[#FDFBF7]/45 transition-colors hover:text-[#D4A373]"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
