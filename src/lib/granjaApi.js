import { granjaData as fallbackGranjaData } from '../data/granjaData';
import { isSupabaseConfigured, MEDIA_BUCKET, supabase } from './supabase';

function pickText(value, fallback = '') {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim();
  }
  return fallback;
}

export function formatWhatsappDisplay(rawNumber, fallback = '') {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  if (!digits) return fallback;
  if (digits.startsWith('57') && digits.length === 12) {
    return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return `+${digits}`;
}

/**
 * Convierte enlaces comunes de YouTube Shorts, TikTok o Facebook Reels
 * en URLs aptas para iframe embed 9:16 y detecta la plataforma automáticamente.
 */
export function parseVideoUrl(rawUrl) {
  const url = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  if (!url) {
    return {
      embedUrl: '',
      enlaceExterno: 'https://www.youtube.com/shorts',
      plataforma: 'YouTube Shorts',
    };
  }

  // YouTube Shorts / Watch / youtu.be / Embed
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:shorts\/|embed\/|watch\?v=)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i
  );
  if (ytMatch?.[1]) {
    const videoId = ytMatch[1];
    return {
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
      enlaceExterno: url,
      plataforma: 'YouTube Shorts',
    };
  }

  // TikTok
  if (/tiktok\.com/i.test(url)) {
    const ttMatch = url.match(/(?:\/video\/|\/embed\/v2\/)(\d+)/i);
    return {
      embedUrl: ttMatch?.[1] ? `https://www.tiktok.com/embed/v2/${ttMatch[1]}` : '',
      enlaceExterno: url,
      plataforma: 'TikTok',
    };
  }

  // Facebook Reels / Videos
  if (/facebook\.com|fb\.watch/i.test(url)) {
    const isPluginUrl = /facebook\.com\/plugins\/video\.php/i.test(url);
    const canEmbed = isPluginUrl || /facebook\.com\/(?:reel|.*\/videos)\//i.test(url);
    return {
      embedUrl: isPluginUrl
        ? url
        : canEmbed
          ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`
          : '',
      enlaceExterno: url,
      plataforma: 'Facebook Reels',
    };
  }

  return {
    embedUrl: /\/embed/i.test(url) ? url : '',
    enlaceExterno: url,
    plataforma: 'Video Educativo',
  };
}

function inferStatusVariant(estado = '') {
  const norm = estado.toLowerCase();
  if (norm.includes('reproductor') || norm.includes('próxima') || norm.includes('proxima') || norm.includes('reserva')) {
    return 'forest';
  }
  if (norm.includes('agotado') || norm.includes('postura') || norm.includes('pedido') || norm.includes('consulta')) {
    return 'earth';
  }
  return 'sage';
}

function inferIllustration(seccion, categoria = '', titulo = '') {
  const text = `${categoria} ${titulo}`.toLowerCase();
  if (seccion === 'naturaleza') {
    if (text.includes('ave') || text.includes('pájaro') || text.includes('colibr')) return 'ave';
    if (text.includes('flor') || text.includes('planta') || text.includes('árbol')) return 'flora';
    return 'paisaje';
  }
  if (text.includes('huevo') || text.includes('cubeta')) return 'huevos';
  if (text.includes('gallina') || text.includes('polla') || text.includes('ave') || text.includes('avícola')) {
    return 'gallina';
  }
  if (text.includes('abono') || text.includes('ovinaza') || text.includes('compost')) return 'flora';
  if (seccion === 'productos') return 'producto-cordero';
  return 'oveja';
}

function mapCatalogOrProductRow(row) {
  const esProducto = row.seccion === 'productos';
  const categoria = pickText(row.categoria, esProducto ? 'Productos' : 'Ovejas y Corderos');
  const titulo = pickText(row.titulo, esProducto ? 'Producto de Finca' : 'Ejemplar de Granja');
  const estado = pickText(row.estado, 'Disponible');

  return {
    id: String(row.id),
    tipo: esProducto ? 'producto' : 'animal',
    categoria,
    codigo: pickText(
      row.subtitulo || row.codigo,
      esProducto ? 'Producto Fresco · La Flora' : `${categoria} · La Flora`
    ),
    nombre: titulo,
    edadAproximada: pickText(row.detalle || row.edad_aproximada, ''),
    estado,
    varianteEstado: inferStatusVariant(estado),
    precioReferencia: pickText(row.precio_referencia || row.precio, ''),
    descripcionTecnica: pickText(row.descripcion, ''),
    fotoUrl: pickText(row.foto_url, ''),
    videoUrl: pickText(row.video_url || row.enlace_video, ''),
    ilustracion: inferIllustration(row.seccion, categoria, titulo),
    mensajeWhatsapp: esProducto
      ? `Hola Granja Ovina La Flora, deseo consultar disponibilidad y precio del producto: ${titulo}.`
      : `Hola Granja Ovina La Flora, quiero recibir más información sobre: ${titulo} (${categoria}).`,
  };
}

function mapNaturalezaRow(row) {
  const categoria = pickText(row.categoria, 'Paisajes');
  const titulo = pickText(row.titulo, 'Registro de Biodiversidad');

  return {
    id: String(row.id),
    categoria,
    especieOLugar: titulo,
    nombreCientifico: pickText(row.subtitulo, ''),
    temporada: pickText(row.estado, 'Todo el año'),
    zonaFinca: pickText(row.detalle, 'Granja Ovina La Flora'),
    descripcion: pickText(row.descripcion, ''),
    fotoUrl: pickText(row.foto_url, ''),
    ilustracion: inferIllustration('naturaleza', categoria, titulo),
  };
}

function mapEscuelaRow(row) {
  const rawVideo = pickText(row.video_url || row.enlace_video, '');
  const parsedVideo = parseVideoUrl(rawVideo);
  const puntosExtra = pickText(row.detalle, '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  return {
    id: String(row.id),
    titulo: pickText(row.titulo, 'Cápsula Educativa'),
    especie: pickText(row.categoria, 'Ovejas'),
    plataforma: parsedVideo.plataforma,
    duracionVideo: pickText(row.estado, 'Corto 9:16'),
    tiempoLectura: '1 min',
    embedUrl: parsedVideo.embedUrl,
    enlaceExterno: parsedVideo.enlaceExterno,
    fotoUrl: pickText(row.foto_url, ''),
    resumenFicha: pickText(row.descripcion, ''),
    puntosClave: puntosExtra,
    datoPractico: pickText(row.subtitulo, ''),
  };
}

/**
 * Desempaqueta la columna JSON `datos` de `config_granja` (si viene como objeto o JSON string)
 * para que toda la aplicación lea los textos, fotos y enlaces de forma uniforme.
 */
export function unwrapConfigDatos(configRow) {
  if (!configRow || typeof configRow !== 'object') return null;

  let parsedDatos = configRow.datos;
  if (typeof parsedDatos === 'string') {
    try {
      parsedDatos = JSON.parse(parsedDatos);
    } catch {
      parsedDatos = null;
    }
  }

  if (parsedDatos && typeof parsedDatos === 'object' && !Array.isArray(parsedDatos)) {
    return {
      ...configRow,
      ...parsedDatos,
    };
  }

  return configRow;
}

/**
 * Combina la configuración y registros de Supabase con `granjaData.js` como respaldo seguro.
 */
export function mergeGranjaData(rawConfigRow = null, itemsRows = []) {
  const base = fallbackGranjaData;
  const configRow = unwrapConfigDatos(rawConfigRow);
  const whatsappNumero = configRow
    ? pickText(
        String(configRow.whatsapp_numero || configRow.whatsapp || '').replace(/\D/g, ''),
        base.identidad.whatsappNumero
      )
    : base.identidad.whatsappNumero;

  const whatsappVisible = configRow
    ? pickText(
        configRow.whatsapp_visible,
        configRow.whatsapp_numero
          ? formatWhatsappDisplay(configRow.whatsapp_numero, base.identidad.whatsappVisible)
          : base.identidad.whatsappVisible
      )
    : base.identidad.whatsappVisible;

  const redesSociales = base.redesSociales.map((red) => {
    if (!configRow) return red;
    if (red.id === 'facebook') {
      return { ...red, url: pickText(configRow.facebook_url, red.url) };
    }
    if (red.id === 'tiktok') {
      return { ...red, url: pickText(configRow.tiktok_url, red.url) };
    }
    if (red.id === 'youtube') {
      return { ...red, url: pickText(configRow.youtube_url, red.url) };
    }
    return red;
  });

  const safeRows = Array.isArray(itemsRows) ? itemsRows : [];
  const catalogoAndProductosRows = safeRows.filter(
    (r) => r.seccion === 'catalogo' || r.seccion === 'productos'
  );
  const naturalezaRows = safeRows.filter((r) => r.seccion === 'naturaleza');
  const escuelaRows = safeRows.filter((r) => r.seccion === 'escuela');

  // Catálogo + Productos con respaldo automático
  let catalogoItems = base.catalogo.items;
  let catalogoFiltros = base.catalogo.filtros;

  if (catalogoAndProductosRows.length > 0) {
    catalogoItems = catalogoAndProductosRows.map(mapCatalogOrProductRow);
    const animalCategories = Array.from(
      new Set(
        catalogoItems
          .filter((i) => i.tipo === 'animal' && i.categoria && i.categoria !== 'Productos')
          .map((i) => i.categoria)
      )
    );
    const baseAnimalCats = ['Ovejas y Corderos', 'Gallinas y Huevos'];
    const mergedAnimalCats = Array.from(new Set([...baseAnimalCats, ...animalCategories])).filter(
      (cat) => catalogoItems.some((i) => i.tipo === 'animal' && i.categoria === cat)
    );
    const hasProducts = catalogoItems.some(
      (i) => i.tipo === 'producto' || i.categoria === 'Productos'
    );
    catalogoFiltros = [
      'Todos',
      ...mergedAnimalCats,
      ...(hasProducts ? ['Productos'] : []),
    ];
  }

  // Naturaleza con respaldo automático
  let biodiversidadRegistros = base.biodiversidad.registros;
  let biodiversidadFiltros = base.biodiversidad.filtros;

  if (naturalezaRows.length > 0) {
    biodiversidadRegistros = naturalezaRows.map(mapNaturalezaRow);
    const dynamicBioCats = Array.from(
      new Set(biodiversidadRegistros.map((r) => r.categoria).filter(Boolean))
    );
    const orderedCats = Array.from(
      new Set(['Paisajes', 'Flora y Flores', 'Avistamiento de Aves', ...dynamicBioCats])
    ).filter((cat) => biodiversidadRegistros.some((r) => r.categoria === cat));
    biodiversidadFiltros = ['Todo', ...orderedCats];
  }

  // Escuela de Campo con respaldo automático
  const escuelaCapsulas =
    escuelaRows.length > 0 ? escuelaRows.map(mapEscuelaRow) : base.escuelaDeCampo.capsulas;

  return {
    ...base,
    identidad: {
      ...base.identidad,
      ubicacion: configRow
        ? pickText(configRow.ubicacion, base.identidad.ubicacion)
        : base.identidad.ubicacion,
      horarioVisitas: configRow
        ? pickText(configRow.horario_visitas, base.identidad.horarioVisitas)
        : base.identidad.horarioVisitas,
      whatsappNumero,
      whatsappVisible,
    },
    redesSociales,
    hero: {
      ...base.hero,
      etiquetaSuperior: configRow
        ? pickText(configRow.hero_etiqueta, base.hero.etiquetaSuperior)
        : base.hero.etiquetaSuperior,
      titulo: configRow ? pickText(configRow.hero_titulo, base.hero.titulo) : base.hero.titulo,
      subtitulo: configRow
        ? pickText(configRow.hero_subtitulo, base.hero.subtitulo)
        : base.hero.subtitulo,
      pieFotoPanoramica: configRow
        ? pickText(configRow.hero_pie_foto, base.hero.pieFotoPanoramica)
        : base.hero.pieFotoPanoramica,
      fotoPanoramicaUrl: configRow
        ? pickText(configRow.hero_foto_url, base.hero.fotoPanoramicaUrl)
        : base.hero.fotoPanoramicaUrl,
    },
    administrador: {
      ...base.administrador,
      nombre: configRow
        ? pickText(configRow.admin_nombre, base.administrador.nombre)
        : base.administrador.nombre,
      cargo: configRow
        ? pickText(configRow.admin_cargo, base.administrador.cargo)
        : base.administrador.cargo,
      cita: configRow
        ? pickText(configRow.admin_cita, base.administrador.cita)
        : base.administrador.cita,
      biografia: configRow
        ? pickText(configRow.admin_biografia || configRow.admin_bio, base.administrador.biografia)
        : base.administrador.biografia,
      fotoUrl: configRow
        ? pickText(
            configRow.admin_foto_url || configRow.foto_url,
            base.administrador.fotoUrl
          )
        : base.administrador.fotoUrl,
    },
    catalogo: {
      ...base.catalogo,
      filtros: catalogoFiltros,
      items: catalogoItems,
    },
    hospedaje: {
      ...base.hospedaje,
      titulo: configRow
        ? pickText(configRow.hospedaje_titulo, base.hospedaje.titulo)
        : base.hospedaje.titulo,
      subtitulo: configRow
        ? pickText(
            configRow.hospedaje_subtitulo || configRow.hospedaje_descripcion,
            base.hospedaje.subtitulo
          )
        : base.hospedaje.subtitulo,
      capacidad: configRow
        ? pickText(configRow.hospedaje_capacidad, base.hospedaje.capacidad)
        : base.hospedaje.capacidad,
      estanciaMinima: configRow
        ? pickText(configRow.hospedaje_estancia, base.hospedaje.estanciaMinima)
        : base.hospedaje.estanciaMinima,
      incluyeDesayuno: configRow
        ? pickText(configRow.hospedaje_desayuno, base.hospedaje.incluyeDesayuno)
        : base.hospedaje.incluyeDesayuno,
      fotoUrl: configRow
        ? pickText(configRow.hospedaje_foto_url, base.hospedaje.fotoUrl)
        : base.hospedaje.fotoUrl,
    },
    biodiversidad: {
      ...base.biodiversidad,
      filtros: biodiversidadFiltros,
      registros: biodiversidadRegistros,
    },
    escuelaDeCampo: {
      ...base.escuelaDeCampo,
      capsulas: escuelaCapsulas,
    },
  };
}

/**
 * Consulta híbrida de `config_granja` e `items_granja`.
 * Nunca lanza excepciones a la interfaz pública: ante tablas vacías o error de red,
 * retorna los datos locales de respaldo.
 */
export async function fetchHybridGranjaData() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      data: fallbackGranjaData,
      configRow: null,
      itemsRows: [],
      source: 'local',
    };
  }

  try {
    const [configResult, itemsResult] = await Promise.all([
      supabase.from('config_granja').select('*').eq('id', 'principal').maybeSingle(),
      supabase.from('items_granja').select('*').order('created_at', { ascending: false }),
    ]);

    const configRow = !configResult.error ? configResult.data : null;
    const itemsRows =
      !itemsResult.error && Array.isArray(itemsResult.data) ? itemsResult.data : [];

    const hasRemoteData = Boolean(configRow) || itemsRows.length > 0;

    return {
      data: mergeGranjaData(configRow, itemsRows),
      configRow,
      itemsRows,
      source: hasRemoteData ? 'supabase' : 'local-fallback',
    };
  } catch {
    return {
      data: fallbackGranjaData,
      configRow: null,
      itemsRows: [],
      source: 'local-error-fallback',
    };
  }
}

/**
 * Ejecuta una escritura en Supabase tolerando columnas opcionales que aún no existan
 * en una tabla creada manualmente con menos campos.
 */
async function executeWithColumnTolerance(operationFn, initialPayload) {
  const payload = { ...initialPayload };

  for (let attempt = 0; attempt < 15; attempt += 1) {
    const result = await operationFn(payload);
    if (!result.error) {
      return result;
    }

    const msg = result.error.message || '';
    const missingMatch = msg.match(/Could not find the '([^']+)' column/i);
    if (missingMatch?.[1] && Object.prototype.hasOwnProperty.call(payload, missingMatch[1])) {
      const missingCol = missingMatch[1];
      if (missingCol === 'video_url' && payload.video_url && !('enlace_video' in payload)) {
        payload.enlace_video = payload.video_url;
      }
      delete payload[missingCol];
      continue;
    }

    throw result.error;
  }

  throw new Error('No se pudo guardar el registro por diferencias en el esquema de la tabla.');
}

export async function saveConfigGranja(formData) {
  if (!supabase) {
    throw new Error('Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local.');
  }

  const rawDatos =
    formData &&
    typeof formData === 'object' &&
    formData.datos &&
    typeof formData.datos === 'object' &&
    !Array.isArray(formData.datos)
      ? formData.datos
      : formData;

  if (!rawDatos || typeof rawDatos !== 'object' || Array.isArray(rawDatos) || Object.keys(rawDatos).length === 0) {
    throw new Error('El objeto datos de configuración no puede estar vacío.');
  }

  const payload = {
    id: 'principal',
    datos: { ...rawDatos },
  };

  const { data, error } = await supabase
    .from('config_granja')
    .upsert(payload, { onConflict: 'id' })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function createItemGranja(itemValues) {
  if (!supabase) {
    throw new Error('Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local.');
  }

  const payload = {
    ...itemValues,
    updated_at: new Date().toISOString(),
  };

  const { data } = await executeWithColumnTolerance(
    (cleanPayload) => supabase.from('items_granja').insert(cleanPayload).select().single(),
    payload
  );

  return data;
}

export async function updateItemGranja(id, itemValues) {
  if (!supabase) {
    throw new Error('Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local.');
  }

  const payload = {
    ...itemValues,
    updated_at: new Date().toISOString(),
  };

  const { data } = await executeWithColumnTolerance(
    (cleanPayload) =>
      supabase.from('items_granja').update(cleanPayload).eq('id', id).select().single(),
    payload
  );

  return data;
}

export async function deleteItemGranja(id) {
  if (!supabase) {
    throw new Error('Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local.');
  }

  const { error } = await supabase.from('items_granja').delete().eq('id', id);
  if (error) throw error;
}

/**
 * Sube una imagen al bucket público `granja-media` y devuelve su URL pública.
 */
export async function uploadImageToGranjaMedia(file, folder = 'general') {
  if (!supabase) {
    throw new Error('Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para subir imágenes.');
  }
  if (!file) {
    throw new Error('Selecciona un archivo de imagen válido.');
  }
  if (!file.type.startsWith('image/')) {
    throw new Error('El archivo seleccionado debe ser una imagen (JPG, PNG, WEBP, etc.).');
  }
  const maxBytes = 12 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('La imagen supera el tamaño máximo recomendado de 12 MB.');
  }

  const rawExt = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const ext = rawExt || 'jpg';
  const baseName = file.name
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'foto';

  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const filePath = `${folder}/${uniqueSuffix}-${baseName}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) {
    throw new Error('No se pudo obtener la URL pública de la fotografía.');
  }

  return data.publicUrl;
}

/**
 * Convierte los registros base de `granjaData.js` al formato de `items_granja`
 * para que el administrador pueda sembrar la base de datos con 1 clic si está vacía.
 */
export function buildInitialItemsSeed() {
  const base = fallbackGranjaData;

  const catalogSeed = base.catalogo.items.map((item, idx) => ({
    seccion: item.tipo === 'producto' ? 'productos' : 'catalogo',
    categoria: item.categoria,
    titulo: item.nombre,
    subtitulo: item.codigo,
    estado: item.estado,
    detalle: item.edadAproximada || '',
    precio_referencia: item.precioReferencia || '',
    descripcion: item.descripcionTecnica || '',
    foto_url: item.fotoUrl || '',
    video_url: '',
    orden: idx + 1,
  }));

  const bioSeed = base.biodiversidad.registros.map((reg, idx) => ({
    seccion: 'naturaleza',
    categoria: reg.categoria,
    titulo: reg.especieOLugar,
    subtitulo: reg.nombreCientifico || '',
    estado: reg.temporada || 'Todo el año',
    detalle: reg.zonaFinca || '',
    precio_referencia: '',
    descripcion: reg.descripcion || '',
    foto_url: reg.fotoUrl || '',
    video_url: '',
    orden: idx + 1,
  }));

  const schoolSeed = base.escuelaDeCampo.capsulas.map((cap, idx) => ({
    seccion: 'escuela',
    categoria: cap.especie || 'Ovejas',
    titulo: cap.titulo,
    subtitulo: cap.datoPractico || '',
    estado: cap.duracionVideo || '0:55',
    detalle: Array.isArray(cap.puntosClave) ? cap.puntosClave.join('\n') : '',
    precio_referencia: '',
    descripcion: cap.resumenFicha || '',
    foto_url: '',
    video_url: cap.embedUrl || cap.enlaceExterno || '',
    orden: idx + 1,
  }));

  return [...catalogSeed, ...bioSeed, ...schoolSeed];
}
