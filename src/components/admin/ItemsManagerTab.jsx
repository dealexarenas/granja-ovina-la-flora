import { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bird,
  CheckCircle2,
  DatabaseBackup,
  Edit3,
  GraduationCap,
  Loader2,
  Plus,
  Search,
  ShoppingBag,
  Tag,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { useGranja } from '../../context/GranjaContext';
import {
  buildInitialItemsSeed,
  createItemGranja,
  deleteItemGranja,
  parseVideoUrl,
  updateItemGranja,
} from '../../lib/granjaApi';
import ImageUploadField from './ImageUploadField';

const SECTION_META = {
  catalogo: {
    label: 'Catálogo Animal',
    shortLabel: 'Catálogo',
    icon: Tag,
    badgeClass: 'bg-[#E9F3EE] text-[#1B4332] border-[#40916C]/30',
    categoriasSugeridas: ['Ovejas y Corderos', 'Gallinas y Huevos'],
    estadosSugeridos: ['Disponible', 'Reproductor', 'Lote de postura', 'Próxima postura', 'Reservado'],
    tituloPlaceholder: 'Ej. Macondo (Macho Reproductor Katahdin)',
    subtituloLabel: 'Código o línea genética (opcional)',
    subtituloPlaceholder: 'Ej. OV-01 · Reproductor Katahdin',
    detalleLabel: 'Edad aproximada o etapa (opcional)',
    detallePlaceholder: 'Ej. 5 a 7 meses',
    mostrarPrecio: true,
    precioPlaceholder: 'Ej. Consultar peso y lote / Pie de cría',
  },
  productos: {
    label: 'Productos de Finca',
    shortLabel: 'Productos',
    icon: ShoppingBag,
    badgeClass: 'bg-[#F7EDE2] text-[#8C5A2B] border-[#D4A373]/45',
    categoriasSugeridas: ['Productos', 'Huevos de Campo', 'Corderos en Pie', 'Abono Orgánico'],
    estadosSugeridos: ['Disponible', 'Bajo pedido', 'Recolección diaria', 'Agotado'],
    tituloPlaceholder: 'Ej. Cubeta de Huevos de Campo (x30)',
    subtituloLabel: 'Código o presentación corta (opcional)',
    subtituloPlaceholder: 'Ej. PROD-HV · Recolección Diaria',
    detalleLabel: 'Peso o presentación (opcional)',
    detallePlaceholder: 'Ej. Recolección del día · Tipo AA / A',
    mostrarPrecio: true,
    precioPlaceholder: 'Ej. $22.000 COP / Bajo pedido semanal',
  },
  naturaleza: {
    label: 'Naturaleza y Biodiversidad',
    shortLabel: 'Naturaleza',
    icon: Bird,
    badgeClass: 'bg-[#E9F3EE] text-[#1B4332] border-[#40916C]/30',
    categoriasSugeridas: ['Paisajes', 'Flora y Flores', 'Avistamiento de Aves'],
    estadosSugeridos: ['Todo el año', 'Temporada de lluvias', 'Floración estacional', 'Residente'],
    tituloPlaceholder: 'Ej. Azulejo Común o Sietecueros Andino',
    subtituloLabel: 'Nombre científico o ecosistema (opcional)',
    subtituloPlaceholder: 'Ej. Thraupis episcopus',
    detalleLabel: 'Zona de la finca donde se observa (opcional)',
    detallePlaceholder: 'Ej. Frutales cercanos a la casa y huerta',
    mostrarPrecio: false,
    precioPlaceholder: '',
  },
  escuela: {
    label: 'Escuela de Campo',
    shortLabel: 'Escuela',
    icon: GraduationCap,
    badgeClass: 'bg-[#1B4332] text-[#FDFBF7] border-[#1B4332]',
    categoriasSugeridas: ['Ovejas', 'Gallinas', 'Pastoreo y Suelo', 'Biodiversidad'],
    estadosSugeridos: ['0:55', '0:45', '1:00', 'Publicado'],
    tituloPlaceholder: 'Ej. Método FAMACHA: revisando mucosas para detectar anemia',
    subtituloLabel: 'Dato práctico "En La Flora" (opcional)',
    subtituloPlaceholder: 'Ej. Revisamos el rebaño cada 15 días en temporada de lluvias.',
    detalleLabel: 'Puntos clave de 1 minuto (uno por línea, opcional)',
    detallePlaceholder: 'Color rosado intenso: animal sano.\nRotar potreros corta el ciclo parasitario.',
    mostrarPrecio: false,
    precioPlaceholder: '',
  },
};

function createEmptyForm(seccion = 'catalogo') {
  const meta = SECTION_META[seccion] || SECTION_META.catalogo;
  return {
    seccion,
    categoria: meta.categoriasSugeridas[0] || '',
    titulo: '',
    estado: meta.estadosSugeridos[0] || 'Disponible',
    subtitulo: '',
    detalle: '',
    precio_referencia: '',
    descripcion: '',
    video_url: '',
    foto_url: '',
  };
}

export default function ItemsManagerTab() {
  const { itemsRows, refreshGranjaData } = useGranja();
  const formTopRef = useRef(null);

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(() => createEmptyForm('catalogo'));
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [filtroSeccion, setFiltroSeccion] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const metaActual = SECTION_META[form.seccion] || SECTION_META.catalogo;

  const handleSeccionChange = (nuevaSeccion) => {
    const nuevoMeta = SECTION_META[nuevaSeccion] || SECTION_META.catalogo;
    setForm((prev) => ({
      ...prev,
      seccion: nuevaSeccion,
      categoria: editingId ? prev.categoria : nuevoMeta.categoriasSugeridas[0] || '',
      estado: editingId ? prev.estado : nuevoMeta.estadosSugeridos[0] || 'Disponible',
    }));
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = (keepSeccion = form.seccion) => {
    setEditingId(null);
    setForm(createEmptyForm(keepSeccion));
  };

  const handleEditItem = (row) => {
    setFeedback({ type: '', message: '' });
    setEditingId(row.id);
    setForm({
      seccion: row.seccion || 'catalogo',
      categoria: row.categoria || '',
      titulo: row.titulo || '',
      estado: row.estado || 'Disponible',
      subtitulo: row.subtitulo || row.codigo || '',
      detalle: row.detalle || row.edad_aproximada || '',
      precio_referencia: row.precio_referencia || '',
      descripcion: row.descripcion || '',
      video_url: row.video_url || row.enlace_video || '',
      foto_url: row.foto_url || '',
    });
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.titulo.trim()) return;

    setSaving(true);
    setFeedback({ type: '', message: '' });

    const payload = {
      seccion: form.seccion,
      categoria: form.categoria.trim(),
      titulo: form.titulo.trim(),
      estado: form.estado.trim(),
      subtitulo: form.subtitulo.trim(),
      detalle: form.detalle.trim(),
      precio_referencia: form.precio_referencia.trim(),
      descripcion: form.descripcion.trim(),
      video_url: form.video_url.trim(),
      foto_url: form.foto_url.trim(),
    };

    try {
      if (editingId) {
        await updateItemGranja(editingId, payload);
        setFeedback({
          type: 'success',
          message: `Registro "${payload.titulo}" actualizado correctamente.`,
        });
      } else {
        await createItemGranja(payload);
        setFeedback({
          type: 'success',
          message: `Nuevo registro "${payload.titulo}" creado en ${metaActual.label}.`,
        });
      }
      await refreshGranjaData();
      resetForm(form.seccion);
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err?.message ||
          'No se pudo guardar el registro en items_granja. Revisa tu conexión y permisos RLS.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, titulo) => {
    setDeletingId(id);
    setFeedback({ type: '', message: '' });
    try {
      await deleteItemGranja(id);
      if (editingId === id) {
        resetForm(form.seccion);
      }
      setConfirmDeleteId(null);
      await refreshGranjaData();
      setFeedback({
        type: 'success',
        message: `Registro "${titulo}" eliminado de Supabase.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'No se pudo eliminar el registro.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleSeedInitialItems = async () => {
    setSeeding(true);
    setFeedback({ type: '', message: '' });
    try {
      const seedItems = buildInitialItemsSeed();
      for (const item of seedItems) {
        await createItemGranja(item);
      }
      await refreshGranjaData();
      setFeedback({
        type: 'success',
        message: `Se importaron ${seedItems.length} registros base en items_granja. Ahora puedes editarlos o eliminarlos libremente.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err?.message ||
          'Error al importar los registros iniciales. Verifica que la tabla items_granja esté creada.',
      });
    } finally {
      setSeeding(false);
    }
  };

  const filteredItems = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return itemsRows.filter((row) => {
      if (filtroSeccion !== 'todas' && row.seccion !== filtroSeccion) return false;
      if (!q) return true;
      return (
        (row.titulo || '').toLowerCase().includes(q) ||
        (row.categoria || '').toLowerCase().includes(q) ||
        (row.descripcion || '').toLowerCase().includes(q)
      );
    });
  }, [itemsRows, filtroSeccion, busqueda]);

  const countBySection = (sec) => {
    if (sec === 'todas') return itemsRows.length;
    return itemsRows.filter((r) => r.seccion === sec).length;
  };

  const parsedPreviewVideo = form.video_url.trim() ? parseVideoUrl(form.video_url) : null;

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F2937] placeholder:text-[#52605A]/55 focus:border-[#40916C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#40916C]/20';

  return (
    <div className="space-y-8" ref={formTopRef}>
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

      {/* Formulario Crear / Editar */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#1B4332]/12 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B4332]/8 pb-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E9F3EE] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1B4332]">
              {editingId ? 'Modo Edición' : 'Nuevo Registro'}
            </span>
            <h2 className="mt-1 text-xl font-semibold text-[#1B4332]">
              {editingId
                ? `Editando: ${form.titulo || 'Registro seleccionado'}`
                : 'Agregar a Catálogo, Productos, Naturaleza o Escuela'}
            </h2>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={() => resetForm(form.seccion)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2 text-xs font-semibold text-[#1F2937] transition-colors hover:bg-[#F5EFE6]"
            >
              <X className="h-4 w-4" />
              <span>Cancelar edición</span>
            </button>
          )}
        </div>

        {/* Selector visual de Sección */}
        <div className="mt-5">
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
            1. Elige la sección de la página
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {Object.entries(SECTION_META).map(([key, info]) => {
              const IconComp = info.icon;
              const selected = form.seccion === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSeccionChange(key)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                    selected
                      ? 'border-[#1B4332] bg-[#1B4332] text-[#FDFBF7] shadow-xs'
                      : 'border-[#1B4332]/15 bg-[#FDFBF7] text-[#1F2937] hover:border-[#40916C] hover:bg-[#E9F3EE]/50'
                  }`}
                >
                  <IconComp
                    className={`h-4.5 w-4.5 shrink-0 ${
                      selected ? 'text-[#D4A373]' : 'text-[#40916C]'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">{info.shortLabel}</p>
                    <p
                      className={`truncate text-[10px] ${
                        selected ? 'text-[#FDFBF7]/75' : 'text-[#52605A]'
                      }`}
                    >
                      {key}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Campos principales */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Título *
            </label>
            <input
              type="text"
              required
              value={form.titulo}
              onChange={(e) => updateField('titulo', e.target.value)}
              placeholder={metaActual.tituloPlaceholder}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Categoría *
            </label>
            <input
              type="text"
              required
              value={form.categoria}
              onChange={(e) => updateField('categoria', e.target.value)}
              placeholder="Selecciona o escribe una categoría"
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {metaActual.categoriasSugeridas.map((sug) => (
                <button
                  key={sug}
                  type="button"
                  onClick={() => updateField('categoria', sug)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                    form.categoria === sug
                      ? 'bg-[#40916C] text-white'
                      : 'bg-[#E9F3EE] text-[#1B4332] hover:bg-[#40916C]/20'
                  }`}
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              {form.seccion === 'naturaleza'
                ? 'Estado / Temporada'
                : form.seccion === 'escuela'
                  ? 'Estado / Duración del corto'
                  : 'Estado'}
            </label>
            <input
              type="text"
              value={form.estado}
              onChange={(e) => updateField('estado', e.target.value)}
              placeholder="Ej. Disponible"
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {metaActual.estadosSugeridos.map((est) => (
                <button
                  key={est}
                  type="button"
                  onClick={() => updateField('estado', est)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                    form.estado === est
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#F5EFE6] text-[#52605A] hover:bg-[#E9F3EE]'
                  }`}
                >
                  {est}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              {metaActual.subtituloLabel}
            </label>
            <input
              type="text"
              value={form.subtitulo}
              onChange={(e) => updateField('subtitulo', e.target.value)}
              placeholder={metaActual.subtituloPlaceholder}
              className={inputClass}
            />
          </div>

          <div className={metaActual.mostrarPrecio ? '' : 'sm:col-span-2'}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              {metaActual.detalleLabel}
            </label>
            {form.seccion === 'escuela' ? (
              <textarea
                rows={2}
                value={form.detalle}
                onChange={(e) => updateField('detalle', e.target.value)}
                placeholder={metaActual.detallePlaceholder}
                className={inputClass}
              />
            ) : (
              <input
                type="text"
                value={form.detalle}
                onChange={(e) => updateField('detalle', e.target.value)}
                placeholder={metaActual.detallePlaceholder}
                className={inputClass}
              />
            )}
          </div>

          {metaActual.mostrarPrecio && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
                Precio o referencia comercial (opcional)
              </label>
              <input
                type="text"
                value={form.precio_referencia}
                onChange={(e) => updateField('precio_referencia', e.target.value)}
                placeholder={metaActual.precioPlaceholder}
                className={inputClass}
              />
            </div>
          )}

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              Descripción
            </label>
            <textarea
              rows={3}
              value={form.descripcion}
              onChange={(e) => updateField('descripcion', e.target.value)}
              placeholder="Describe las características principales, manejo técnico o resumen educativo..."
              className={inputClass}
            />
          </div>

          {/* Enlace de video (Shorts / TikTok / Reels) */}
          <div className="sm:col-span-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
              <Video className="h-3.5 w-3.5 text-[#40916C]" />
              <span>
                Enlace de video YouTube Shorts / TikTok / Facebook Reels{' '}
                {form.seccion === 'escuela' ? '(Recomendado para cápsula 9:16)' : '(Opcional)'}
              </span>
            </label>
            <input
              type="url"
              value={form.video_url}
              onChange={(e) => updateField('video_url', e.target.value)}
              placeholder="https://www.youtube.com/shorts/... o https://www.tiktok.com/@.../video/..."
              className={inputClass}
            />
            {parsedPreviewVideo && (
              <p className="mt-1 text-xs text-[#40916C]">
                Plataforma detectada: <strong>{parsedPreviewVideo.plataforma}</strong>
                {parsedPreviewVideo.embedUrl
                  ? ' · Video listo para incrustarse en formato 9:16.'
                  : ' · Se mostrará con botón de reproducción hacia el enlace externo.'}
              </p>
            )}
          </div>

          {/* Subida directa de fotografía */}
          <div className="sm:col-span-2">
            <ImageUploadField
              label="Fotografía del registro (foto_url)"
              helperText={
                form.seccion === 'escuela'
                  ? 'Portada vertical 9:16 para la cápsula educativa (puedes recortarla o encajarla al marco).'
                  : 'Proporción 4:3 exacta de las tarjetas de la galería (puedes recortarla o encajarla al marco).'
              }
              value={form.foto_url}
              onChange={(url) => updateField('foto_url', url)}
              folder={form.seccion}
              aspectClass={form.seccion === 'escuela' ? 'aspect-[9/16]' : 'aspect-[4/3]'}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-end gap-2.5 border-t border-[#1B4332]/8 pt-5 sm:flex-row">
          {editingId && (
            <button
              type="button"
              onClick={() => resetForm(form.seccion)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#1F2937] hover:bg-[#F5EFE6]"
            >
              Cancelar
            </button>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#40916C] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : editingId ? (
              <CheckCircle2 className="h-4 w-4 text-[#D4A373]" />
            ) : (
              <Plus className="h-4 w-4 text-[#D4A373]" />
            )}
            <span>
              {saving
                ? 'Guardando...'
                : editingId
                  ? 'Actualizar Registro'
                  : `Guardar en ${metaActual.shortLabel}`}
            </span>
          </button>
        </div>
      </form>

      {/* Listado y administración de registros existentes */}
      <section className="rounded-3xl border border-[#1B4332]/10 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-4 border-b border-[#1B4332]/8 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-[#1B4332]">
              Registros guardados en Supabase ({itemsRows.length})
            </h3>
            <p className="mt-0.5 text-xs text-[#52605A]">
              Filtra por sección para editar o eliminar elementos publicados en{' '}
              <code className="font-semibold text-[#1B4332]">items_granja</code>.
            </p>
          </div>

          {/* Buscador */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52605A]" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por título o categoría..."
              className="w-full rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] py-2 pl-9 pr-3.5 text-xs text-[#1F2937] placeholder:text-[#52605A]/60 focus:border-[#40916C] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Filtros por sección */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'todas', label: 'Todas' },
            { id: 'catalogo', label: 'Catálogo' },
            { id: 'productos', label: 'Productos' },
            { id: 'naturaleza', label: 'Naturaleza' },
            { id: 'escuela', label: 'Escuela' },
          ].map((tab) => {
            const active = filtroSeccion === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFiltroSeccion(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#1B4332] text-[#FDFBF7]'
                    : 'border border-[#1B4332]/15 bg-[#FDFBF7] text-[#1F2937] hover:border-[#40916C]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    active ? 'bg-[#FDFBF7]/20 text-[#FDFBF7]' : 'bg-[#F5EFE6] text-[#52605A]'
                  }`}
                >
                  {countBySection(tab.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Estado vacío con opción de importar respaldo local */}
        {itemsRows.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#1B4332]/20 bg-[#FDFBF7] p-6 text-center sm:p-8">
            <DatabaseBackup className="mx-auto h-9 w-9 text-[#40916C]" />
            <h4 className="mt-3 text-base font-semibold text-[#1B4332]">
              La tabla items_granja aún está vacía
            </h4>
            <p className="mx-auto mt-1.5 max-w-lg text-xs leading-relaxed text-[#52605A]">
              Mientras no haya registros aquí, la web pública muestra automáticamente los datos de
              respaldo de <code>granjaData.js</code>. Puedes crear tu primer registro arriba o
              importar el catálogo base con un clic para editarlo libremente.
            </p>
            <button
              type="button"
              onClick={handleSeedInitialItems}
              disabled={seeding}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#1B4332]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#1B4332] shadow-2xs transition-all hover:border-[#40916C] hover:bg-[#E9F3EE] disabled:opacity-60"
            >
              {seeding ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#40916C]" />
              ) : (
                <DatabaseBackup className="h-4 w-4 text-[#40916C]" />
              )}
              <span>
                {seeding
                  ? 'Importando catálogo base...'
                  : 'Importar datos base de ejemplo a Supabase'}
              </span>
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-[#FDFBF7] p-6 text-center text-sm text-[#52605A]">
            No hay registros que coincidan con el filtro actual.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {filteredItems.map((row) => {
              const secInfo = SECTION_META[row.seccion] || SECTION_META.catalogo;
              const isConfirming = confirmDeleteId === row.id;
              const isDeleting = deletingId === row.id;

              return (
                <article
                  key={row.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#1B4332]/12 bg-[#FDFBF7] p-4 transition-all hover:border-[#40916C]/40"
                >
                  <div className="flex gap-3.5">
                    {/* Miniatura */}
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#1B4332]/10 bg-[#F5EFE6]">
                      {row.foto_url ? (
                        <img
                          src={row.foto_url}
                          alt={row.titulo}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[10px] font-semibold text-[#52605A]">
                          Sin foto
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${secInfo.badgeClass}`}
                        >
                          {secInfo.shortLabel}
                        </span>
                        {row.categoria && (
                          <span className="truncate rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#52605A]">
                            {row.categoria}
                          </span>
                        )}
                        {row.estado && (
                          <span className="rounded-full bg-[#E9F3EE] px-2 py-0.5 text-[10px] font-semibold text-[#1B4332]">
                            {row.estado}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-1.5 truncate font-sans text-sm font-bold text-[#1B4332]">
                        {row.titulo}
                      </h4>

                      {row.descripcion && (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52605A]">
                          {row.descripcion}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="mt-3.5 flex items-center justify-end gap-2 border-t border-[#1B4332]/8 pt-3">
                    {isConfirming ? (
                      <>
                        <span className="mr-auto text-xs font-semibold text-red-700">
                          ¿Eliminar este registro?
                        </span>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          disabled={isDeleting}
                          className="cursor-pointer rounded-lg border border-[#1B4332]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1F2937]"
                        >
                          No
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id, row.titulo)}
                          disabled={isDeleting}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                        >
                          {isDeleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                          <span>Sí, eliminar</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleEditItem(row)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#1B4332]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#40916C] hover:bg-[#E9F3EE]"
                        >
                          <Edit3 className="h-3.5 w-3.5 text-[#40916C]" />
                          <span>Editar</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(row.id)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Eliminar</span>
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
