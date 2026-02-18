export interface BlogPost {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  content: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'ia-transformando-documentacion-tecnica-industrial',
    title: 'Como la IA esta transformando la documentacion tecnica industrial',
    category: 'AI',
    date: '15 feb 2026',
    readTime: '6 min',
    excerpt:
      'Descubre como los modelos de vision artificial estan revolucionando la forma en que las empresas industriales gestionan sus catalogos de producto.',
    content: [
      'La inteligencia artificial esta cambiando radicalmente la forma en que las empresas industriales gestionan su documentacion tecnica. Los modelos de vision por computadora, como Claude Vision, son capaces de analizar planos tecnicos complejos y extraer datos estructurados de forma automatica, algo que hasta hace poco requeria horas de trabajo manual.',
      'En el sector manufacturero, cada producto tiene asociada una ficha tecnica que incluye dimensiones, materiales, peso, especificaciones electricas y mucho mas. Tradicionalmente, estos datos se introducian manualmente desde planos en papel o PDFs, un proceso lento, propenso a errores y dificilmente escalable.',
      'Con herramientas como DOSSIER, las empresas pueden digitalizar sus catalogos completos en una fraccion del tiempo. El flujo es simple: se sube un PDF tecnico, la IA analiza el documento, extrae los datos relevantes y genera descripciones comerciales en multiples idiomas automaticamente.',
      'El impacto es significativo: empresas que dedicaban semanas a actualizar su catalogo ahora completan el proceso en horas. Ademas, la consistencia de los datos mejora drasticamente al eliminar la variabilidad del proceso manual. El futuro de la documentacion tecnica industrial es digital, automatizado y potenciado por IA.',
    ],
  },
  {
    slug: '5-errores-fichas-tecnicas-producto',
    title: '5 errores comunes al crear fichas tecnicas de producto',
    category: 'Industria',
    date: '8 feb 2026',
    readTime: '4 min',
    excerpt:
      'Desde inconsistencias en el formato hasta traducciones inexactas. Analizamos los errores mas frecuentes y como DOSSIER los resuelve.',
    content: [
      'Crear fichas tecnicas de producto es una tarea critica para cualquier fabricante. Sin embargo, muchos equipos cometen errores recurrentes que afectan la calidad de su catalogo y, en ultima instancia, sus ventas. Hemos identificado los 5 errores mas comunes tras trabajar con decenas de empresas industriales.',
      'El primer error es la inconsistencia en el formato. Cuando diferentes personas crean fichas, cada una sigue su propio estilo. Esto genera un catalogo desorganizado que transmite falta de profesionalidad. El segundo error son las traducciones inexactas: usar traductores genericos para terminologia tecnica industrial genera textos que no resuenan con el publico objetivo de cada mercado.',
      'El tercer error es la duplicacion de esfuerzo. Muchas empresas mantienen hojas de calculo paralelas con los mismos datos, lo que inevitablemente genera versiones desactualizadas. El cuarto es la falta de un workflow de revision: fichas que se publican sin pasar por un proceso de aprobacion formal. Y el quinto es no aprovechar los datos para generar descripciones comerciales atractivas.',
      'DOSSIER resuelve estos cinco problemas con un enfoque integral: extraccion automatica para eliminar errores de transcripcion, generacion de descripciones en 4 idiomas con terminologia adecuada, una unica fuente de verdad para todos los datos, un workflow de revision con roles definidos, y scores de calidad automaticos para cada descripcion generada.',
    ],
  },
  {
    slug: 'guia-exportar-catalogo-pdf-dossier',
    title: 'Guia: Exportar tu catalogo completo en PDF con DOSSIER',
    category: 'Tutoriales',
    date: '1 feb 2026',
    readTime: '8 min',
    excerpt:
      'Paso a paso para configurar tu plantilla de marca, generar fichas en lote y exportar un catalogo profesional en minutos.',
    content: [
      'Una de las funcionalidades mas potentes de DOSSIER es la capacidad de exportar fichas tecnicas en PDF con el branding de tu empresa. En esta guia te mostramos como configurar tu plantilla, preparar tus fichas y generar un catalogo profesional completo.',
      'El primer paso es configurar tu plantilla de marca. Desde el panel de administracion, puedes subir tu logo, seleccionar tus colores corporativos y elegir la tipografia. DOSSIER generara automaticamente un template A4 optimizado para catalogos impresos y digitales.',
      'Una vez configurada la plantilla, el siguiente paso es preparar tus fichas. Asegurate de que todas las fichas que quieres incluir estan en estado "Aprobado" o "Publicado". Puedes usar los filtros de busqueda para seleccionar fichas por categoria, estado o fecha de creacion.',
      'Finalmente, selecciona las fichas que deseas exportar y elige entre descarga individual o masiva en formato ZIP. DOSSIER procesara cada ficha, aplicara tu plantilla de marca y generara PDFs profesionales listos para compartir con tus clientes o incluir en tu catalogo impreso.',
    ],
  },
  {
    slug: 'dossier-2-batch-processing',
    title: 'DOSSIER 2.0: Nuevas funcionalidades de procesamiento por lotes',
    category: 'Producto',
    date: '25 ene 2026',
    readTime: '3 min',
    excerpt:
      'Presentamos el nuevo motor de batch processing: sube cientos de PDFs, regenera descripciones en masa y monitorea el progreso en tiempo real.',
    content: [
      'Estamos emocionados de anunciar DOSSIER 2.0, una actualizacion importante que introduce un motor de procesamiento por lotes completamente rediseñado. Esta funcionalidad ha sido la mas solicitada por nuestros clientes y estamos seguros de que va a transformar la forma en que gestionan sus catalogos.',
      'El nuevo batch processing permite subir cientos de PDFs tecnicos de una sola vez. El sistema los procesara en paralelo, extrayendo datos y generando descripciones automaticamente. Un panel de monitoreo en tiempo real te muestra el progreso de cada archivo, los posibles errores y el tiempo estimado de finalizacion.',
      'Pero la novedad no se limita al upload masivo. Ahora tambien puedes regenerar descripciones en masa para fichas existentes. ¿Has cambiado el tono de comunicacion de tu marca? ¿Necesitas anadir un nuevo idioma a todo el catalogo? Con un solo clic puedes regenerar las descripciones de cientos de fichas manteniendo la coherencia en todo el catalogo.',
      'DOSSIER 2.0 esta disponible desde hoy para todos los usuarios del plan Professional y Enterprise. Los usuarios del plan Starter pueden probar la funcionalidad durante 14 dias como parte de su prueba gratuita del plan Professional.',
    ],
  },
]
