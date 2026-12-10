/* Contenido de la home. Sale de las fases 02 (investigación), 03 (UX y
   arquitectura) y 04 (mockup). Lo usan la página, los datos estructurados
   (JSON-LD) y las versiones para agentes de IA (llms.txt y llms-full.txt). */

export const navLinks = [
  { href: "#producto", label: "Producto" },
  { href: "#funciones", label: "Funciones" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#para-quien", label: "Para quién" },
  { href: "#preguntas", label: "Preguntas" },
] as const

export const heroPoints = [
  "Diseñado junto a una propietaria y su equipo",
  "En español de España, sin tecnicismos",
  "Se aprende sin formación",
] as const

export const stats = [
  {
    value: "69 %",
    label: "de los gimnasios de España son independientes",
    source: "Informe del sector fitness, España Activa y Deloitte",
  },
  {
    value: "3 de 3",
    label: "personas entrevistadas han vivido fallos al inscribir",
    source: "Entrevistas propias, octubre de 2026",
  },
  {
    value: "4",
    label: "secciones en el menú: Inicio, Clientes, Cobros y Ajustes",
    source: "Arquitectura de NexoGym",
  },
  {
    value: "2 clics",
    label: "como máximo para llegar a cualquier pantalla",
    source: "Mapa de navegación",
  },
] as const

export const problems = [
  {
    title: "Inscripciones que hay que repetir",
    text: "A mitad del alta, el programa pide un dato que no suele exigir y toca empezar de nuevo delante del cliente, con la foto incluida.",
  },
  {
    title: "El efectivo, en un Excel aparte",
    text: "Si el programa no registra los pagos en metálico, la caja queda partida en dos sitios y ninguna consulta de ventas es fiable.",
  },
  {
    title: "Filtros que no se entienden",
    text: "Los datos están, pero consultar las ventas de un día concreto se convierte en un acertijo de fechas y términos ambiguos.",
  },
  {
    title: "Un bloqueo para todo el equipo",
    text: "Si un campo no se deja corregir, la persona en prácticas no puede seguir y tiene que llamar a la propietaria.",
  },
] as const

export const features = [
  {
    id: "inscripcion",
    kicker: "Alta y baja de clientes",
    title: "Una inscripción guiada que nunca se pierde",
    text: "Un asistente de cinco pasos (datos personales, foto, abono, cobro y resumen) valida cada paso antes de avanzar y guarda un borrador automáticamente. Si algo falla, los datos y la foto siguen ahí.",
    points: [
      "Borrador automático en cada paso: cualquier compañero lo continúa desde Inicio.",
      "Si el DNI ya existe, ofrece dos salidas: abrir su ficha o corregir el DNI.",
      "Cliente, abono y cobro se guardan juntos: o se guarda todo, o nada.",
      "La baja registra fecha y motivo y no borra el historial.",
    ],
  },
  {
    id: "cobros",
    kicker: "Cobros con cualquier método",
    title: "Todos los cobros, también el efectivo",
    text: "Cobra un alta, una renovación u otro concepto en efectivo, con tarjeta o por domiciliación. En efectivo, NexoGym calcula el cambio y, antes de guardar, te pide confirmar el importe y el método.",
    points: [
      "El cambio a devolver se calcula al momento.",
      "«Cobrar más tarde» deja el abono como pendiente de pago.",
      "Un cobro anulado se ve tachado, pero nunca desaparece.",
      "La administradora ve el total del día desglosado por método.",
    ],
  },
  {
    id: "busqueda",
    kicker: "Búsqueda con filtros rápidos",
    title: "Cualquier dato, en uno o dos clics",
    text: "Un único buscador por nombre, DNI, teléfono o número de cliente, y filtros preparados para las consultas de cada día. Cada filtro explica qué incluye sin abrir ninguna ayuda.",
    points: [
      "Filtros rápidos: vencen este mes, pendientes de pago, altas de hoy, bajas recientes…",
      "Elige «Un día» o «Entre dos fechas»: nunca escribes la misma fecha dos veces.",
      "Las ventas de cualquier día, con el total en efectivo, tarjeta y domiciliación.",
      "Sin resultados, te dice qué filtro los oculta y cómo seguir.",
    ],
  },
] as const

export const extraFeatures = [
  {
    key: "inicio",
    title: "Inicio con lo pendiente de hoy",
    text: "Altas, vencimientos, pagos pendientes e inscripciones sin terminar en una sola pantalla.",
  },
  {
    key: "ficha",
    title: "Ficha de cliente completa",
    text: "Abono actual, datos personales e historial de cobros y bajas, con todas las acciones a mano.",
  },
  {
    key: "roles",
    title: "Dos roles, permisos claros",
    text: "El empleado atiende la recepción sin ver la caja ni tocar la configuración.",
  },
  {
    key: "anulaciones",
    title: "Anulaciones con rastro",
    text: "El empleado solicita la anulación y la administradora la aprueba o la rechaza. Nada se borra.",
  },
  {
    key: "abonos",
    title: "Tipos de abono a tu medida",
    text: "Nombre, duración y precio. Cambiar un precio no altera los abonos ya vendidos.",
  },
  {
    key: "personal",
    title: "Personal con invitación",
    text: "Cada persona crea su propia contraseña: nadie conoce la de otro.",
  },
] as const

export const benefits = [
  {
    key: "tiempo",
    title: "Menos tiempo en el mostrador",
    text: "Inscribes sin repetir pasos ni volver a pedir datos al cliente que tienes delante.",
  },
  {
    key: "caja",
    title: "La caja, completa y en un solo sitio",
    text: "Adiós al Excel del efectivo: cada cobro queda registrado con su método y con quién lo hizo.",
  },
  {
    key: "equipo",
    title: "Tu equipo trabaja sin llamarte",
    text: "Cada error explica la causa y ofrece una salida, también a quien acaba de empezar.",
  },
  {
    key: "aprender",
    title: "Se aprende en minutos",
    text: "Cuatro secciones con nombres claros y el vocabulario de recepción: abono, baja, cobro.",
  },
  {
    key: "seguro",
    title: "Nada se pierde",
    text: "Borradores automáticos y confirmación antes de cualquier acción que no se pueda deshacer.",
  },
  {
    key: "claro",
    title: "Clara para todo el mundo",
    text: "Contraste AA, texto de 16 px y estados que se indican con texto, no solo con color.",
  },
] as const

export const comparison = [
  {
    before: "Repetir la inscripción completa cuando el sistema falla.",
    after: "Seguir desde el borrador, con la foto ya guardada.",
  },
  {
    before: "Apuntar el efectivo en una hoja de cálculo aparte.",
    after: "Registrar cada cobro, con el cambio calculado.",
  },
  {
    before: "Escribir la misma fecha dos veces para ver un solo día.",
    after: "Pulsar «Un día concreto» y elegirlo en el calendario.",
  },
  {
    before: "Llamar a la propietaria cuando algo se bloquea.",
    after: "Leer qué falla y cómo seguir, en el mismo mensaje.",
  },
  {
    before: "Perderse entre menús con secciones repetidas.",
    after: "Cuatro secciones y todo a dos clics como máximo.",
  },
] as const

export const roles = [
  {
    key: "admin",
    name: "Carmen",
    role: "Propietaria · rol administrador",
    text: "Gestiona sola un gimnasio independiente, casi siempre con un cliente delante. Necesita inscribir rápido, tener todo el dinero en un sitio y delegar la recepción sin perder el control.",
    goal: "Dedicar menos tiempo a la gestión y dejar de ser imprescindible para cada problema.",
  },
  {
    key: "employee",
    name: "Álex",
    role: "Alumno en prácticas · rol empleado",
    text: "Lleva tres meses en el gimnasio e inscribe y da de baja clientes casi a diario. Necesita mensajes que le digan qué falla y poder corregir cualquier dato.",
    goal: "Atender a los clientes sin interrumpir a la propietaria.",
  },
] as const

export const permissions = [
  { action: "Inscribir, dar de baja y reinscribir clientes", admin: true, employee: true },
  { action: "Buscar clientes y ver sus fichas", admin: true, employee: true },
  { action: "Registrar cobros", admin: true, employee: true },
  { action: "Solicitar la anulación de un cobro", admin: false, employee: true, adminNote: "Anula directamente" },
  { action: "Anular cobros y resolver solicitudes", admin: true, employee: false },
  { action: "Ver la caja completa", admin: true, employee: false },
  { action: "Crear tipos de abono y gestionar el personal", admin: true, employee: false },
] as const

export const faqs = [
  {
    q: "¿Qué es NexoGym?",
    a: "Una aplicación web de gestión para gimnasios pequeños e independientes. Se centra en tres tareas de recepción: inscribir y dar de baja clientes, registrar cobros con cualquier método y encontrar datos con filtros rápidos.",
  },
  {
    q: "¿Para qué tipo de gimnasio está pensado?",
    a: "Para gimnasios independientes gestionados por su propietario o por un equipo muy reducido, incluido personal en prácticas o temporal que tiene que aprender la herramienta rápido. En España son el 69 % de los centros.",
  },
  {
    q: "¿Qué pasa si una inscripción falla a mitad?",
    a: "Nada se pierde. Cada paso se guarda como borrador, la foto incluida. Si el guardado final falla, los datos siguen en pantalla y basta con pulsar «Reintentar». Con «Guardar y salir», el borrador queda en Inicio para que cualquier compañero lo continúe.",
  },
  {
    q: "¿Puedo registrar los pagos en efectivo?",
    a: "Sí. El efectivo es un método más, junto a la tarjeta y la domiciliación. Escribes lo que entrega el cliente y NexoGym calcula el cambio, así que toda la caja queda en el sistema sin hojas de cálculo aparte.",
  },
  {
    q: "¿Qué puede hacer un empleado y qué no?",
    a: "Puede inscribir, dar de baja, buscar clientes y registrar cobros. No ve la caja completa ni los ajustes. Si se equivoca en un cobro, solicita la anulación y la administradora la aprueba o la rechaza.",
  },
  {
    q: "¿Qué no incluye la primera versión?",
    a: "Quedan para más adelante la app para socios, los avisos automáticos de vencimiento, las remesas bancarias, la conexión con el datáfono, las reservas de clases y el control de acceso. El entrenamiento y la nutrición se descartan: exceden lo que necesita un gimnasio pequeño.",
  },
  {
    q: "¿En qué estado está el proyecto?",
    a: "NexoGym es un Proyecto Intermodular de 2.º de DAW. La investigación, la arquitectura y el mockup de baja fidelidad están terminados. El siguiente paso es el prototipo navegable.",
  },
] as const
