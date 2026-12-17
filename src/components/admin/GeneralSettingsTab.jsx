import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Home,
  Loader2,
  MessageCircle,
  Save,
  Share2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useGranja } from '../../context/GranjaContext';
import { formatWhatsappDisplay, saveConfigGranja, unwrapConfigDatos } from '../../lib/granjaApi';
import ImageUploadField from './ImageUploadField';

function buildFormFromData(granjaData, rawConfigRow) {
  const configRow = unwrapConfigDatos(rawConfigRow);
  const getSocial = (id) =>
    granjaData.redesSociales.find((red) => red.id === id)?.url || '';

  return {
    hero_etiqueta: configRow?.hero_etiqueta ?? granjaData.hero.etiquetaSuperior ?? '',
    hero_titulo: configRow?.hero_titulo ?? granjaData.hero.titulo ?? '',
    hero_subtitulo: configRow?.hero_subtitulo ?? granjaData.hero.subtitulo ?? '',
    hero_pie_foto: configRow?.hero_pie_foto ?? granjaData.hero.pieFotoPanoramica ?? '',
    hero_foto_url: configRow?.hero_foto_url ?? granjaData.hero.fotoPanoramicaUrl ?? '',

    admin_nombre: configRow?.admin_nombre ?? granjaData.administrador.nombre ?? '',
    admin_cargo: configRow?.admin_cargo ?? granjaData.administrador.cargo ?? '',
    admin_cita: configRow?.admin_cita ?? granjaData.administrador.cita ?? '',
    admin_biografia:
      configRow?.admin_biografia ?? configRow?.admin_bio ?? granjaData.administrador.biografia ?? '',
    foto_url:
      configRow?.admin_foto_url ?? configRow?.foto_url ?? granjaData.administrador.fotoUrl ?? '',

    hospedaje_titulo: configRow?.hospedaje_titulo ?? granjaData.hospedaje.titulo ?? '',
    hospedaje_subtitulo:
      configRow?.hospedaje_subtitulo ?? granjaData.hospedaje.subtitulo ?? '',
    hospedaje_capacidad:
      configRow?.hospedaje_capacidad ?? granjaData.hospedaje.capacidad ?? '',
    hospedaje_estancia:
      configRow?.hospedaje_estancia ?? granjaData.hospedaje.estanciaMinima ?? '',
    hospedaje_desayuno:
      configRow?.hospedaje_desayuno ?? granjaData.hospedaje.incluyeDesayuno ?? '',
    hospedaje_foto_url:
      configRow?.hospedaje_foto_url ?? granjaData.hospedaje.fotoUrl ?? '',

    whatsapp_numero:
      configRow?.whatsapp_numero ?? granjaData.identidad.whatsappNumero ?? '',
    whatsapp_visible:
      configRow?.whatsapp_visible ?? granjaData.identidad.whatsappVisible ?? '',
    ubicacion: configRow?.ubicacion ?? granjaData.identidad.ubicacion ?? '',
    horario_visitas:
      configRow?.horario_visitas ?? granjaData.identidad.horarioVisitas ?? '',
    facebook_url: configRow?.facebook_url ?? getSocial('facebook'),
    tiktok_url: configRow?.tiktok_url ?? getSocial('tiktok'),
    youtube_url: configRow?.youtube_url ?? getSocial('youtube'),
  };
}

export default function GeneralSettingsTab() {
  const { granjaData, configRow, refreshGranjaData } = useGranja();
  const [form, setForm] = useState(() => buildFormFromData(granjaData, configRow));
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    setForm(buildFormFromData(granjaData, configRow));
  }, [granjaData, configRow]);

  const updateField = (field, value) => {
    setFeedback({ type: '', message: '' });
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleWhatsappChange = (rawVal) => {
    const cleanDigits = rawVal.replace(/\D/g, '');
    setFeedback({ type: '', message: '' });
    setForm((prev) => ({
      ...prev,
      whatsapp_numero: cleanDigits,
      whatsapp_visible: formatWhatsappDisplay(cleanDigits, prev.whatsapp_visible),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });

    try {
      const formData = {
        ...form,
        admin_foto_url: form.foto_url || '',
        foto_url: form.foto_url || '',
      };

      await saveConfigGranja({
        id: 'principal',
        datos: formData,
      });
      await refreshGranjaData();
      setFeedback({
        type: 'success',
        message:
          'Datos generales guardados en config_granja (id = "principal", columna datos). La web pública ya refleja los cambios.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err?.message ||
          'No se pudieron guardar los cambios. Verifica que la tabla config_granja exista en Supabase.',
      });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] placeholder:text-[#52605A]/55 focus:border-[#40916C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#40916C]/20';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {feedback.message && (
        <div
          className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm ${
            feedback.type === 'success'
              ? 'border-[#40916C]/35 bg-[#E9F3EE] text-[#1B4332]'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#40916C]" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          )}
          <span className="font-medium">{feedback.message}</span>
        </div>
      )}

      {/* 1. Portada / Hero */}
      <section className="rounded-3xl border border-[#1B4332]/10 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#1B4332]/8 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9F3EE] text-[#1B4332]">
            <Sparkles className="h-5 w-5 text-[#40916C]" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-[#1B4332] sm:text-xl">
              Portada Principal (Hero)
            </h2>
            <p className="text-xs text-[#52605A]">
              Textos de bienvenida y fotografía panorámica principal de la finca
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Etiqueta superior
            </label>
            <input
              type="text"
              value={form.hero_etiqueta}
              onChange={(e) => updateField('hero_etiqueta', e.target.value)}
              placeholder="Agroturismo Educativo · Colombia"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Título principal
            </label>
            <input
              type="text"
              value={form.hero_titulo}
              onChange={(e) => updateField('hero_titulo', e.target.value)}
              placeholder="Granja Ovina La Flora"
              className={inputClass}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Subtítulo descriptivo
            </label>
            <textarea
              rows={2}
              value={form.hero_subtitulo}
              onChange={(e) => updateField('hero_subtitulo', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Pie de foto panorámica
            </label>
            <input
              type="text"
              value={form.hero_pie_foto}
              onChange={(e) => updateField('hero_pie_foto', e.target.value)}
              placeholder="Praderas en rotación silvopastoril · Vereda La Flora, Colombia"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageUploadField
              label="Foto panorámica de portada"
              helperText="Proporción panorámica exacta de la portada (21:10). Puedes recortar o encajar la foto completa."
              value={form.hero_foto_url}
              onChange={(url) => updateField('hero_foto_url', url)}
              folder="hero"
              aspectClass="aspect-[21/10]"
            />
          </div>
        </div>
      </section>

      {/* 2. Administrador */}
      <section className="rounded-3xl border border-[#1B4332]/10 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#1B4332]/8 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F7EDE2] text-[#8C5A2B]">
            <UserCheck className="h-5 w-5 text-[#D4A373]" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-[#1B4332] sm:text-xl">
              Administrador de la Granja
            </h2>
            <p className="text-xs text-[#52605A]">
              Retrato oficial (`foto_url`), cita y biografía de presentación
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Nombre completo
            </label>
            <input
              type="text"
              value={form.admin_nombre}
              onChange={(e) => updateField('admin_nombre', e.target.value)}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Cargo o rol en la finca
            </label>
            <input
              type="text"
              value={form.admin_cargo}
              onChange={(e) => updateField('admin_cargo', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Cita o frase destacada
            </label>
            <textarea
              rows={2}
              value={form.admin_cita}
              onChange={(e) => updateField('admin_cita', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Biografía del administrador
            </label>
            <textarea
              rows={4}
              value={form.admin_biografia}
              onChange={(e) => updateField('admin_biografia', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageUploadField
              label="Fotografía del Administrador (foto_url)"
              helperText="Proporción de retrato 4:5 (igual al marco de Quiénes Somos). Si está vacío se muestra el avatar oficial."
              value={form.foto_url}
              onChange={(url) => updateField('foto_url', url)}
              folder="administrador"
              aspectClass="aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* 3. Hospedaje Rural */}
      <section className="rounded-3xl border border-[#1B4332]/10 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#1B4332]/8 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9F3EE] text-[#1B4332]">
            <Home className="h-5 w-5 text-[#40916C]" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-[#1B4332] sm:text-xl">
              Información de Hospedaje Rural
            </h2>
            <p className="text-xs text-[#52605A]">
              Capacidad, horarios de estadía, alimentación y fotografía de la casa
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Título de la sección de hospedaje
            </label>
            <input
              type="text"
              value={form.hospedaje_titulo}
              onChange={(e) => updateField('hospedaje_titulo', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Descripción general del hospedaje
            </label>
            <textarea
              rows={2}
              value={form.hospedaje_subtitulo}
              onChange={(e) => updateField('hospedaje_subtitulo', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Capacidad máxima
            </label>
            <input
              type="text"
              value={form.hospedaje_capacidad}
              onChange={(e) => updateField('hospedaje_capacidad', e.target.value)}
              placeholder="Hasta 6 huéspedes (2 habitaciones familiares)"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Estadía y horarios Check-in / Check-out
            </label>
            <input
              type="text"
              value={form.hospedaje_estancia}
              onChange={(e) => updateField('hospedaje_estancia', e.target.value)}
              placeholder="1 noche · Check-in 2:00 p. m. / Check-out 12:00 m."
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Alimentación incluida
            </label>
            <input
              type="text"
              value={form.hospedaje_desayuno}
              onChange={(e) => updateField('hospedaje_desayuno', e.target.value)}
              placeholder="Desayuno campesino con huevos recién recogidos y café de origen"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageUploadField
              label="Fotografía de la Casa de Hospedaje"
              helperText="Fotografía exterior o interior de la casa rural."
              value={form.hospedaje_foto_url}
              onChange={(url) => updateField('hospedaje_foto_url', url)}
              folder="hospedaje"
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* 4. WhatsApp y Redes Sociales */}
      <section className="rounded-3xl border border-[#1B4332]/10 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#1B4332]/8 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FDFBF7]">
            <Share2 className="h-5 w-5 text-[#D4A373]" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-[#1B4332] sm:text-xl">
              WhatsApp, Contacto y Redes Sociales
            </h2>
            <p className="text-xs text-[#52605A]">
              Actualiza el número de atención directa y los enlaces oficiales
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              <MessageCircle className="h-3.5 w-3.5 text-[#40916C]" />
              <span>Número de WhatsApp (con código país, sin +)</span>
            </label>
            <input
              type="tel"
              value={form.whatsapp_numero}
              onChange={(e) => handleWhatsappChange(e.target.value)}
              placeholder="573100000000"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              WhatsApp visible en el pie de página
            </label>
            <input
              type="text"
              value={form.whatsapp_visible}
              onChange={(e) => updateField('whatsapp_visible', e.target.value)}
              placeholder="+57 310 000 0000"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Ubicación de la granja
            </label>
            <input
              type="text"
              value={form.ubicacion}
              onChange={(e) => updateField('ubicacion', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Horario de visitas
            </label>
            <input
              type="text"
              value={form.horario_visitas}
              onChange={(e) => updateField('horario_visitas', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Enlace de Facebook
            </label>
            <input
              type="url"
              value={form.facebook_url}
              onChange={(e) => updateField('facebook_url', e.target.value)}
              placeholder="https://www.facebook.com/..."
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Enlace de TikTok
            </label>
            <input
              type="url"
              value={form.tiktok_url}
              onChange={(e) => updateField('tiktok_url', e.target.value)}
              placeholder="https://www.tiktok.com/@..."
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Enlace de YouTube / Shorts
            </label>
            <input
              type="url"
              value={form.youtube_url}
              onChange={(e) => updateField('youtube_url', e.target.value)}
              placeholder="https://www.youtube.com/@..."
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Barra de guardado fija abajo en móvil */}
      <div className="sticky bottom-4 z-20 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#1B4332]/15 bg-[#FDFBF7]/95 p-4 shadow-lg backdrop-blur-md sm:flex-row sm:items-center">
        <p className="text-xs text-[#52605A]">
          Los cambios se guardan en <code className="font-semibold text-[#1B4332]">config_granja</code> con{' '}
          <code className="font-semibold text-[#1B4332]">id = &apos;principal&apos;</code>.
        </p>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#40916C] disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4 text-[#D4A373]" />
          )}
          <span>{saving ? 'Guardando cambios...' : 'Guardar Datos Generales'}</span>
        </button>
      </div>
    </form>
  );
}
