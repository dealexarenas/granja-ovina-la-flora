import { useState } from 'react';
import {
  Binoculars,
  CalendarDays,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  Egg,
  Home,
  MessageCircle,
  Users,
} from 'lucide-react';
import { useGranja } from '../context/GranjaContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SmartImage from './SmartImage';

const ACTIVITY_ICONS = {
  Compass,
  Egg,
  Binoculars,
};

function formatDateReadable(isoDate) {
  if (!isoDate) return 'Por definir';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export default function LodgingSection() {
  const { granjaData } = useGranja();
  const { hospedaje, identidad } = granjaData;
  const [nombre, setNombre] = useState('');
  const [fechaLlegada, setFechaLlegada] = useState('');
  const [fechaSalida, setFechaSalida] = useState('');
  const [huespedes, setHuespedes] = useState('2');
  const [notas, setNotas] = useState('');

  const construirMensajeHospedaje = () => {
    const saludo = nombre.trim()
      ? `Hola Granja Ovina La Flora, soy ${nombre.trim()}.`
      : 'Hola Granja Ovina La Flora.';

    const partes = [
      `${saludo} Quiero consultar disponibilidad para hospedaje rural:`,
      `• Fecha estimada de llegada: ${formatDateReadable(fechaLlegada)}`,
      `• Fecha estimada de salida: ${formatDateReadable(fechaSalida)}`,
      `• Número de huéspedes: ${huespedes} ${Number(huespedes) === 1 ? 'persona' : 'personas'}`,
    ];

    if (notas.trim()) {
      partes.push(`• Comentarios / intereses: ${notas.trim()}`);
    }

    partes.push('¿Me podrían compartir tarifas y disponibilidad?');
    return partes.join('\n');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const url = buildWhatsAppUrl(construirMensajeHospedaje(), identidad.whatsappNumero);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="hospedaje" className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EDE2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#8C5A2B]">
            <Home className="h-3.5 w-3.5 text-[#D4A373]" />
            {hospedaje.etiqueta}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
            {hospedaje.titulo}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52605A] sm:text-base">
            {hospedaje.subtitulo}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: información + actividades */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#1B4332]/10 bg-white shadow-sm">
              <SmartImage
                src={hospedaje.fotoUrl}
                alt={hospedaje.fotoAlt}
                variant="hospedaje"
                aspectClass="aspect-[16/9]"
                caption="Casa campesina rodeada de jardines nativos y praderas"
              />

              {/* Datos clave de estadía */}
              <div className="grid gap-4 border-t border-[#1B4332]/8 p-5 sm:grid-cols-3 sm:p-6">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#40916C]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#52605A]">
                      Capacidad
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#1F2937]">
                      {hospedaje.capacidad}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#40916C]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#52605A]">
                      Estadía
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#1F2937]">
                      {hospedaje.estanciaMinima}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Coffee className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D4A373]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#52605A]">
                      Alimentación
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#1F2937]">
                      {hospedaje.incluyeDesayuno}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actividades incluidas */}
            <div>
              <h3 className="text-xl font-semibold text-[#1B4332]">
                Actividades incluidas durante tu visita
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {hospedaje.actividadesIncluidas.map((actividad) => {
                  const IconComponent = ACTIVITY_ICONS[actividad.icono] || Compass;
                  return (
                    <div
                      key={actividad.titulo}
                      className="rounded-2xl border border-[#1B4332]/10 bg-white p-5 shadow-xs"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F3EE] text-[#1B4332]">
                        <IconComponent className="h-5 w-5 text-[#40916C]" />
                      </div>
                      <h4 className="mt-3.5 font-sans text-sm font-bold text-[#1B4332]">
                        {actividad.titulo}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#52605A]">
                        {actividad.descripcion}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recomendaciones prácticas */}
            <div className="rounded-2xl border border-[#40916C]/20 bg-[#E9F3EE]/55 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                Qué traer a la finca
              </p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {hospedaje.recomendaciones.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-xs text-[#1F2937]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#40916C]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Columna derecha: formulario rápido para WhatsApp */}
          <div className="rounded-3xl border border-[#1B4332]/12 bg-white p-6 shadow-md sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FDFBF7]">
                <CalendarDays className="h-5 w-5 text-[#D4A373]" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-[#1B4332]">
                  Consulta rápida de hospedaje
                </h3>
                <p className="text-xs text-[#52605A]">
                  Arma tu solicitud y envíala directo a nuestro WhatsApp
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="hospedaje-nombre"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                >
                  Tu nombre (opcional)
                </label>
                <input
                  id="hospedaje-nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Laura Gómez"
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] placeholder:text-[#52605A]/60 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hospedaje-llegada"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                  >
                    Fecha estimada llegada
                  </label>
                  <input
                    id="hospedaje-llegada"
                    type="date"
                    min={todayIso}
                    value={fechaLlegada}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFechaLlegada(val);
                      if (fechaSalida && val && fechaSalida < val) {
                        setFechaSalida(val);
                      }
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hospedaje-salida"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                  >
                    Fecha estimada salida
                  </label>
                  <input
                    id="hospedaje-salida"
                    type="date"
                    min={fechaLlegada || todayIso}
                    value={fechaSalida}
                    onChange={(e) => setFechaSalida(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hospedaje-huespedes"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                >
                  Número de huéspedes
                </label>
                <select
                  id="hospedaje-huespedes"
                  value={huespedes}
                  onChange={(e) => setHuespedes(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                >
                  <option value="1">1 huésped</option>
                  <option value="2">2 huéspedes (pareja o amigos)</option>
                  <option value="3">3 huéspedes</option>
                  <option value="4">4 huéspedes (familia)</option>
                  <option value="5">5 huéspedes</option>
                  <option value="6">6 huéspedes (capacidad máxima)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hospedaje-notas"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]"
                >
                  Interés especial o preguntas (opcional)
                </label>
                <textarea
                  id="hospedaje-notas"
                  rows={2}
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Ej. Vamos con niños, nos interesa el recorrido de apriscos y avistamiento de aves."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] placeholder:text-[#52605A]/60 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
                />
              </div>

              {/* Vista previa del mensaje */}
              <div className="rounded-2xl border border-[#1B4332]/10 bg-[#FDFBF7] p-3.5 text-xs text-[#52605A]">
                <p className="font-semibold text-[#1B4332]">
                  Resumen que se enviará a WhatsApp:
                </p>
                <p className="mt-1 whitespace-pre-line leading-relaxed">
                  {construirMensajeHospedaje()}
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#40916C] hover:shadow-md"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>Enviar consulta de hospedaje por WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
