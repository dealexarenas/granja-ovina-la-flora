/**
 * ============================================================================
 * ARCHIVO CENTRAL DE DATOS — GRANJA OVINA LA FLORA
 * ============================================================================
 * Edita aquí textos, números de WhatsApp, enlaces de redes sociales,
 * catálogo de animales/productos, galería de biodiversidad y cápsulas de video.
 *
 * CÓMO AGREGAR FOTOS REALES:
 * 1. Guarda tus imágenes en la carpeta: /public/imagenes/
 *    Ejemplo: /public/imagenes/hero-finca.jpg
 * 2. Escribe la ruta en el campo `fotoUrl`: "/imagenes/hero-finca.jpg"
 *    (También puedes pegar una URL externa https://...)
 * 3. Si dejas `fotoUrl: ""`, la web mostrará automáticamente un marco ilustrado
 *    limpio con la etiqueta "Foto real próximamente" sin imágenes rotas.
 */

export const granjaData = {
  identidad: {
    nombre: 'Granja Ovina La Flora',
    lemaCorto: 'Ecosistema Agropecuario & Agroturismo Educativo',
    ubicacion: 'Vereda La Flora · Montaña Andina, Colombia',
    altitud: '1.950 m s. n. m. · Clima templado de montaña',
    horarioVisitas: 'Miércoles a domingo · 8:00 a. m. – 4:30 p. m. (con reserva previa)',
    // Reemplaza por el número real en formato internacional sin "+" ni espacios (ej: 573001234567)
    whatsappNumero: '573100000000',
    whatsappVisible: '+57 310 000 0000',
    correoContacto: 'hola@granjaovinalaflora.co',
  },

  redesSociales: [
    {
      id: 'facebook',
      nombre: 'Facebook',
      usuario: '@GranjaOvinaLaFlora',
      url: 'https://www.facebook.com/',
      descripcion: 'Bitácora semanal de la finca y jornadas de puertas abiertas',
    },
    {
      id: 'tiktok',
      nombre: 'TikTok',
      usuario: '@granjaovinalaflora',
      url: 'https://www.tiktok.com/',
      descripcion: 'Rutinas diarias en apriscos, pastoreo y curiosidades del campo',
    },
    {
      id: 'youtube',
      nombre: 'YouTube Shorts',
      usuario: '@GranjaOvinaLaFlora',
      url: 'https://www.youtube.com/shorts',
      descripcion: 'Cápsulas educativas sobre salud ovina, avicultura y biodiversidad',
    },
  ],

  navegacion: [
    { id: 'inicio', etiqueta: 'Inicio' },
    { id: 'administrador', etiqueta: 'Quiénes Somos' },
    { id: 'catalogo', etiqueta: 'Granja y Productos' },
    { id: 'hospedaje', etiqueta: 'Hospedaje' },
    { id: 'biodiversidad', etiqueta: 'Biodiversidad' },
    { id: 'escuela', etiqueta: 'Escuela de Campo' },
  ],

  hero: {
    etiquetaSuperior: 'Agroturismo Educativo · Colombia',
    titulo: 'Granja Ovina La Flora',
    subtitulo:
      'Crianza ovina responsable, productos frescos de campo, hospedaje rural y agroturismo educativo de puertas abiertas.',
    ctaPrimario: {
      texto: 'Explorar Granja y Productos',
      href: '#catalogo',
    },
    ctaSecundario: {
      texto: 'Consultar Hospedaje',
      href: '#hospedaje',
    },
    // Agrega aquí tu foto panorámica principal (ej: "/imagenes/hero-la-flora.jpg")
    fotoPanoramicaUrl: '',
    fotoPanoramicaAlt: 'Vista panorámica de praderas y apriscos en Granja Ovina La Flora',
    pieFotoPanoramica: 'Praderas en rotación silvopastoril · Vereda La Flora, Colombia',
    indicadores: [
      { valor: '100%', etiqueta: 'Pastoreo rotacional y bienestar animal' },
      { valor: 'Puertas abiertas', etiqueta: 'Recorridos guiados y aprendizaje real' },
      { valor: 'Fresco de finca', etiqueta: 'Corderos seleccionados y huevos de campo' },
    ],
  },

  administrador: {
    etiqueta: 'Identidad Humana',
    titulo: 'Conoce al Administrador',
    nombre: 'Carlos Andrés Restrepo',
    cargo: 'Administrador y Responsable de Manejo Agropecuario',
    // Coloca aquí el retrato real (ej: "/imagenes/administrador.jpg"). Si está vacío, se muestra el avatar oficial de la granja.
    fotoUrl: '',
    fotoAlt: 'Retrato del administrador de Granja Ovina La Flora',
    cita: '“Criar con respeto significa observar cada animal, cuidar el suelo que lo alimenta y abrir las puertas para compartir cómo se produce alimento sano.”',
    biografia:
      'Al frente de Granja Ovina La Flora, coordino el manejo zootécnico del rebaño ovino, la avicultura en pastoreo libre y la recuperación de corredores de flora nativa. Nuestro proyecto nace con una convicción clara: demostrar que la producción agropecuaria familiar puede ser técnicamente rigurosa, transparente y profundamente respetuosa con el ecosistema de montaña.',
    pilares: [
      {
        titulo: 'Bienestar Animal Verificable',
        descripcion:
          'Protocolos sanitarios preventivos, apriscos elevados y ventilados, agua fresca permanente y manejo de bajo estrés en cada etapa del rebaño.',
        icono: 'HeartHandshake',
      },
      {
        titulo: 'Manejo Técnico Responsable',
        descripcion:
          'Registros individuales de peso, ganancia diaria, pariciones y desparasitación estratégica para asegurar animales sanos y productivos.',
        icono: 'ClipboardCheck',
      },
      {
        titulo: 'Conservación Ambiental',
        descripcion:
          'Sistemas silvopastoriles, compostaje de abono ovino para huertas locales y protección activa de nacimientos de agua y aves residentes.',
        icono: 'TreePine',
      },
    ],
    mensajeWhatsapp:
      'Hola, me gustaría conversar con el administrador de Granja Ovina La Flora sobre una visita educativa o asesoría.',
  },

  catalogo: {
    etiqueta: 'Producción Responsable',
    titulo: 'Granja, Productos y Catálogo Animal',
    descripcion:
      'Conoce nuestros lotes ovinos, nuestras gallinas en pastoreo y los productos frescos disponibles directamente desde la finca. Consulta disponibilidad actualizada por WhatsApp.',
    filtros: ['Todos', 'Ovejas y Corderos', 'Gallinas y Huevos', 'Productos'],
    items: [
      {
        id: 'ov-01',
        tipo: 'animal',
        categoria: 'Ovejas y Corderos',
        codigo: 'OV-01 · Reproductor Katahdin',
        nombre: 'Macondo (Macho Reproductor)',
        edadAproximada: '2 años y 4 meses',
        estado: 'Reproductor',
        varianteEstado: 'forest',
        precioReferencia: 'Pie de cría de la granja',
        descripcionTecnica:
          'Ejemplar de pelo con excelente conformación cárnica, alta rusticidad para clima medio-frío y comprobada resistencia natural a parásitos gastrointestinales. Plan vacunal y vermifugación al día.',
        fotoUrl: '',
        ilustracion: 'oveja',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, quiero conocer más información sobre la línea genética del reproductor OV-01 (Macondo) y próximas crías.',
      },
      {
        id: 'ov-04',
        tipo: 'animal',
        categoria: 'Ovejas y Corderos',
        codigo: 'OV-04 · Lote de Levante',
        nombre: 'Corderas Criollas × Dorper',
        edadAproximada: '5 a 7 meses',
        estado: 'Disponible',
        varianteEstado: 'sage',
        precioReferencia: 'Consultar peso y lote',
        descripcionTecnica:
          'Hembras destetadas criadas en pastoreo rotacional con suplementación mineral balanceada. Ideales para iniciar o renovar pequeños apriscos familiares por su docilidad y habilidad materna.',
        fotoUrl: '',
        ilustracion: 'cordero',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, estoy interesado(a) en el lote OV-04 de Corderas Criollas x Dorper. ¿Me comparten disponibilidad y precios?',
      },
      {
        id: 'ov-09',
        tipo: 'animal',
        categoria: 'Ovejas y Corderos',
        codigo: 'OV-09 · Corderos en Crecimiento',
        nombre: 'Corderos Machos Destetos',
        edadAproximada: '4 a 6 meses',
        estado: 'Disponible',
        varianteEstado: 'sage',
        precioReferencia: 'Venta en pie o programada',
        descripcionTecnica:
          'Lote homogéneo alimentado con forrajes locales (estrella, botón de oro y heno de corte) y seguimiento sanitario quincenal. Trazabilidad completa desde nacimiento en aprisco.',
        fotoUrl: '',
        ilustracion: 'cordero',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, quiero consultar disponibilidad y pesos del lote OV-09 de Corderos Machos Destetos.',
      },
      {
        id: 'av-02',
        tipo: 'animal',
        categoria: 'Gallinas y Huevos',
        codigo: 'AV-02 · Lote Avícola Pastoreo',
        nombre: 'Gallinas Ponedoras Hy-Line & Criollas',
        edadAproximada: '34 semanas',
        estado: 'Lote de postura',
        varianteEstado: 'earth',
        precioReferencia: 'Producción diaria de huevos',
        descripcionTecnica:
          'Aves criadas en sistema semi-pastoreo libre de jaulas, con acceso diario a pradera verde, baño de tierra natural y dieta complementada con maíz molido y forraje fresco.',
        fotoUrl: '',
        ilustracion: 'gallina',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, me gustaría conocer más sobre su manejo de gallinas ponedoras en pastoreo (Lote AV-02).',
      },
      {
        id: 'av-05',
        tipo: 'animal',
        categoria: 'Gallinas y Huevos',
        codigo: 'AV-05 · Pollas de Reemplazo',
        nombre: 'Pollas Campesinas en Levante',
        edadAproximada: '14 semanas',
        estado: 'Próxima postura',
        varianteEstado: 'forest',
        precioReferencia: 'Reserva por lote',
        descripcionTecnica:
          'Aves jóvenes adaptadas a clima de montaña con esquema completo de vacunación inicial. Preparadas para iniciar postura saludable en patios rurales o proyectos familiares.',
        fotoUrl: '',
        ilustracion: 'gallina',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, quiero consultar información sobre el lote AV-05 de Pollas Campesinas en Levante.',
      },
      {
        id: 'pr-01',
        tipo: 'producto',
        categoria: 'Productos',
        codigo: 'PROD-OV · Producto de Finca',
        nombre: 'Corderos Seleccionados de Granja',
        edadAproximada: 'Peso vivo 28 – 38 kg',
        estado: 'Disponible',
        varianteEstado: 'sage',
        precioReferencia: 'Bajo pedido semanal',
        descripcionTecnica:
          'Venta directa de corderos criados con alimentación natural en pradera, libres de estrés y con certificación sanitaria de origen. Atención para familias, fincas y eventos gastronómicos.',
        fotoUrl: '',
        ilustracion: 'producto-cordero',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, deseo consultar precios, pesos disponibles y entrega para la compra de corderos de la finca.',
      },
      {
        id: 'pr-02',
        tipo: 'producto',
        categoria: 'Productos',
        codigo: 'PROD-HV · Recolección Diaria',
        nombre: 'Cubeta de Huevos de Campo (x30)',
        edadAproximada: 'Recolección del día · Tipo AA / A',
        estado: 'Disponible',
        varianteEstado: 'sage',
        precioReferencia: 'Cubeta x30 o media cubeta x15',
        descripcionTecnica:
          'Huevos frescos de gallinas en pastoreo libre con yema intensa, cáscara firme y sabor auténtico de finca. Empacados a mano cada mañana para entrega local o recogida en la granja.',
        fotoUrl: '',
        ilustracion: 'huevos',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, quiero pedir cubetas de huevos de campo frescos. ¿Tienen disponibilidad para esta semana?',
      },
      {
        id: 'pr-03',
        tipo: 'producto',
        categoria: 'Productos',
        codigo: 'PROD-AB · Economía Circular',
        nombre: 'Abono Orgánico de Ovinaza Compostada',
        edadAproximada: 'Bulto x 25 kg · Madurado 90 días',
        estado: 'Disponible',
        varianteEstado: 'earth',
        precioReferencia: 'Ideal para huertas y jardines',
        descripcionTecnica:
          'Subproducto compostado de nuestros apriscos, rico en materia orgánica y libre de semillas de maleza. Excelente acondicionador natural para hortalizas, frutales y plantas ornamentales.',
        fotoUrl: '',
        ilustracion: 'flora',
        mensajeWhatsapp:
          'Hola Granja Ovina La Flora, me interesa adquirir bultos de abono orgánico de ovinaza compostada. ¿Cuál es el valor y disponibilidad?',
      },
    ],
  },

  hospedaje: {
    etiqueta: 'Estancia en la Finca',
    titulo: 'Hospedaje y Experiencia Rural',
    subtitulo:
      'Despierta entre neblina de montaña, canto de aves y el ritmo sereno de la vida agropecuaria. Una casa campesina cómoda, cálida y rodeada de naturaleza viva.',
    fotoUrl: '',
    fotoAlt: 'Casa rural de hospedaje rodeada de jardines en Granja Ovina La Flora',
    capacidad: 'Hasta 6 huéspedes (2 habitaciones familiares + sala con chimenea)',
    estanciaMinima: '1 noche · Check-in 2:00 p. m. / Check-out 12:00 m.',
    incluyeDesayuno: 'Desayuno campesino con huevos recién recogidos y café de origen',
    actividadesIncluidas: [
      {
        titulo: 'Recorrido Guiado por Apriscos',
        descripcion:
          'Acompaña al administrador en el manejo matutino de las ovejas y corderos, conociendo su alimentación, cuidado sanitario y comportamiento.',
        icono: 'Compass',
      },
      {
        titulo: 'Recolección de Huevos de Campo',
        descripcion:
          'Actividad ideal para familias y niños: visita los nidales de nuestras gallinas en pastoreo y cosecha los huevos frescos para el desayuno.',
        icono: 'Egg',
      },
      {
        titulo: 'Sendero de Flora y Avistamiento de Aves',
        descripcion:
          'Caminata interpretativa de baja dificultad entre jardines nativos, cercas vivas y miradores naturales con binoculares disponibles.',
        icono: 'Binoculars',
      },
    ],
    recomendaciones: [
      'Botas pantaneras o calzado cómodo de agarre',
      'Chaqueta ligera para las tardes frescas de montaña',
      'Bloqueador solar y cámara o binoculares',
    ],
  },

  biodiversidad: {
    etiqueta: 'Galería Evolutiva',
    titulo: 'Naturaleza y Biodiversidad',
    descripcion:
      'La finca es también un refugio vivo que documentamos paso a paso. Explora los paisajes, la flora nativa y las aves que visitan Granja Ovina La Flora a lo largo del año.',
    filtros: ['Todo', 'Paisajes', 'Flora y Flores', 'Avistamiento de Aves'],
    registros: [
      {
        id: 'bio-01',
        categoria: 'Paisajes',
        especieOLugar: 'Mirador de las Praderas Altas',
        nombreCientifico: 'Ecosistema silvopastoril andino',
        temporada: 'Todo el año (amaneceres despejados en julio – agosto)',
        zonaFinca: 'Potrero Norte · Sendero La Loma',
        descripcion:
          'Panorámica abierta hacia las montañas vecinas, donde el pastoreo rotacional convive con árboles nativos que dan sombra al rebaño.',
        fotoUrl: '',
        ilustracion: 'paisaje',
      },
      {
        id: 'bio-02',
        categoria: 'Flora y Flores',
        especieOLugar: 'Sietecueros Andino',
        nombreCientifico: 'Andesanthus lepidotus',
        temporada: 'Floración intensa: marzo – mayo y octubre – noviembre',
        zonaFinca: 'Lindero de la quebrada y jardín principal',
        descripcion:
          'Árbol nativo de flores moradas y fucsias que atrae abejas nativas, abejorros y colibríes durante las épocas de lluvia.',
        fotoUrl: '',
        ilustracion: 'flora',
      },
      {
        id: 'bio-03',
        categoria: 'Avistamiento de Aves',
        especieOLugar: 'Azulejo Común',
        nombreCientifico: 'Thraupis episcopus',
        temporada: 'Residente todo el año (6:00 a. m. – 8:30 a. m.)',
        zonaFinca: 'Frutales cercanos a la casa y huerta',
        descripcion:
          'Visitante frecuente en los árboles de guayaba y mora silvestre. Fácil de observar desde el corredor principal durante el desayuno.',
        fotoUrl: '',
        ilustracion: 'ave',
      },
      {
        id: 'bio-04',
        categoria: 'Avistamiento de Aves',
        especieOLugar: 'Colibrí Coliverde',
        nombreCientifico: 'Colibri coruscans',
        temporada: 'Todo el año · Mayor actividad en mañanas soleadas',
        zonaFinca: 'Jardín de polinizadores y cercas vivas',
        descripcion:
          'Especie territorial de plumaje verde iridiscente con destellos violeta, habitual en nuestras flores de salvia y borrachero nativo.',
        fotoUrl: '',
        ilustracion: 'ave',
      },
      {
        id: 'bio-05',
        categoria: 'Flora y Flores',
        especieOLugar: 'Botón de Oro (Forraje Melífero)',
        nombreCientifico: 'Tithonia diversifolia',
        temporada: 'Floración escalonada casi todo el año',
        zonaFinca: 'Banco mixto de forraje junto a los apriscos',
        descripcion:
          'Planta clave en nuestra agroecología: aporta proteína natural a las ovejas mientras sus flores amarillas nutren a las abejas.',
        fotoUrl: '',
        ilustracion: 'flora',
      },
      {
        id: 'bio-06',
        categoria: 'Paisajes',
        especieOLugar: 'Nacimiento de Agua El Robledal',
        nombreCientifico: 'Microcuenca protegida con bosque de galería',
        temporada: 'Todo el año · Mayor caudal en época de lluvias',
        zonaFinca: 'Reserva baja · Zona de conservación',
        descripcion:
          'Área cercada y libre de ganado dedicada a la regeneración natural de helechos, musgos y especies hídricas que sostienen la finca.',
        fotoUrl: '',
        ilustracion: 'paisaje',
      },
    ],
  },

  escuelaDeCampo: {
    etiqueta: 'Agroturismo Educativo',
    titulo: 'Escuela de Campo',
    descripcion:
      'Cápsulas breves en formato vertical (9:16) y fichas de lectura de 1 minuto para aprender sobre anatomía, nutrición y salud preventiva de ovejas y gallinas.',
    capsulas: [
      {
        id: 'cap-01',
        titulo: 'Sistema digestivo ovino: ¿cómo funciona un rumiante?',
        especie: 'Ovejas',
        plataforma: 'YouTube Shorts',
        duracionVideo: '0:55',
        tiempoLectura: '1 min',
        // Para incrustar un video real, pega el enlace embed:
        // YouTube Shorts: "https://www.youtube.com/embed/VIDEO_ID"
        // TikTok: "https://www.tiktok.com/embed/v2/VIDEO_ID"
        // Facebook Reels: "https://www.facebook.com/plugins/video.php?href=URL_CODIFICADA"
        embedUrl: '',
        enlaceExterno: 'https://www.youtube.com/shorts',
        resumenFicha:
          'Las ovejas poseen cuatro compartimentos estomacales (rumen, retículo, omaso y abomaso) que transforman pastos fibrosos en nutrientes gracias a millones de microorganismos benéficos.',
        puntosClave: [
          'El rumen actúa como una cámara de fermentación viva: nunca cambies su dieta de golpe.',
          'La fibra larga (pasto y heno) estimula la rumia y mantiene estable el pH ruminal.',
          'El agua limpia y las sales mineralizadas son indispensables para la flora ruminal.',
        ],
        datoPractico:
          'En La Flora realizamos transiciones alimenticias graduales de 7 a 10 días para prevenir timpanismo o acidosis.',
      },
      {
        id: 'cap-02',
        titulo: 'Método FAMACHA: revisando mucosas para detectar anemia',
        especie: 'Ovejas',
        plataforma: 'TikTok',
        duracionVideo: '0:48',
        tiempoLectura: '1 min',
        embedUrl: '',
        enlaceExterno: 'https://www.tiktok.com/',
        resumenFicha:
          'Observar el color de la conjuntiva ocular inferior permite evaluar de forma rápida la presencia de parásitos hematófagos como Haemonchus contortus sin sobremedicar al rebaño.',
        puntosClave: [
          'Color rojo intenso a rosado (escala 1–2): animal sano, no requiere desparasitación.',
          'Color pálido o blanquecino (escala 4–5): señal de alerta que requiere atención técnica.',
          'La desparasitación selectiva reduce la resistencia antiparasitaria y protege el suelo.',
        ],
        datoPractico:
          'Revisamos el rebaño cada 15 días en temporada de lluvias y rotamos potreros para cortar el ciclo larvario.',
      },
      {
        id: 'cap-03',
        titulo: 'Anatomía de la gallina ponedora: del alimento al huevo',
        especie: 'Gallinas',
        plataforma: 'Facebook Reels',
        duracionVideo: '0:58',
        tiempoLectura: '1 min',
        embedUrl: '',
        enlaceExterno: 'https://www.facebook.com/',
        resumenFicha:
          'Formar un huevo toma cerca de 24 a 26 horas. Desde el buche y la molleja hasta el oviducto, cada etapa depende de proteína de calidad, calcio biodisponible y tranquilidad.',
        puntosClave: [
          'La molleja tritura granos con ayuda de piedrecillas (grit) que la gallina recoge al pastorear.',
          'Los carotenoides del pasto verde y el maíz pigmentan de forma natural la yema.',
          'La cáscara se mineraliza principalmente durante la noche: el calcio en la tarde es clave.',
        ],
        datoPractico:
          'Nuestros nidales oscuros, secos y con viruta limpia evitan estrés y garantizan huevos limpios sin lavados agresivos.',
      },
    ],
  },

  footer: {
    descripcion:
      'Proyecto familiar colombiano dedicado a la crianza ovina responsable, la producción de alimentos frescos de campo y la educación ambiental de puertas abiertas.',
    notaDerechos: 'Granja Ovina La Flora · Todos los derechos reservados.',
  },
};
