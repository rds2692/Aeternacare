import { site } from './site';

export const paginasComunas = site.areaServida.map((nombre) => ({
  nombre,
  slug: nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
  orientacion: `Para solicitar apoyo en ${nombre}, cuéntanos qué momentos del día requieren más acompañamiento, qué tareas debe cubrir la persona cuidadora y si existe alguna indicación profesional vigente.`,
}));

export const paginasServicios = [
  {
    slug: 'cuidadoras-adulto-mayor',
    cotizacion: 'cuidadora',
    ctaCotizacion: 'Cotizar cuidadora',
    cierreCotizacion: 'Cotiza una cuidadora para tu familiar',
    nombre: 'Cuidadoras de adultos mayores',
    titulo: 'Cuidadora de adulto mayor a domicilio en Santiago',
    tituloSEO: 'Cuidadora de adulto mayor a domicilio en Santiago',
    metaDescripcion:
      'Cotiza una cuidadora de adulto mayor a domicilio en Santiago para turnos diurnos, nocturnos o de 24 horas. Revisa cobertura, alcance y solicita una propuesta.',
    descripcion:
      'Acompañamiento y apoyo en la rutina diaria de adultos mayores, dentro del hogar y según las tareas acordadas con la familia.',
    detalle:
      'Una cuidadora de adulto mayor en Santiago entrega apoyo práctico y compañía dentro del hogar. El servicio se organiza según la autonomía de la persona, la rutina familiar y las tareas que necesiten cubrirse.',
    cuandoContratar: [
      'La persona necesita compañía durante el día y apoyo para mantener una rutina estable.',
      'Requiere ayuda práctica con alimentación, higiene o desplazamiento dentro de la casa.',
      'La familia necesita supervisión y comunicación sobre lo que ocurre durante el turno.',
      'No existe un procedimiento clínico que requiera necesariamente una TENS o una enfermera.',
    ],
    preguntas: [
      {
        pregunta: '¿Cuánto cuesta una cuidadora de adulto mayor en Santiago?',
        respuesta:
          'El valor depende del turno, las horas, la comuna y las tareas acordadas. Los turnos de cuidadora se cotizan según cada caso y el valor final se confirma antes de agendar.',
      },
      {
        pregunta: '¿Qué diferencia hay entre una cuidadora y una TENS?',
        respuesta:
          'La cuidadora entrega acompañamiento y apoyo en la vida diaria. La TENS cuenta con formación técnica y asume cuidados definidos bajo indicación y supervisión profesional.',
      },
      {
        pregunta: '¿Se pueden contratar turnos nocturnos o de 24 horas?',
        respuesta:
          'Sí, según evaluación y disponibilidad. La cobertura de 24 horas requiere acordar cómo se distribuyen los turnos, los descansos y los reemplazos.',
      },
    ],
    incluye: [
      'Acompañamiento y compañía en el hogar',
      'Apoyo en actividades de la vida diaria',
      'Apoyo en alimentación, higiene y movilización según el acuerdo de servicio',
      'Supervisión del bienestar y comunicación con la familia',
    ],
    valor: 'Turnos diurnos, nocturnos y de 24 horas: consultar disponibilidad y valor.',
  },
  {
    slug: 'tens-a-domicilio',
    cotizacion: 'tens',
    ctaCotizacion: 'Cotizar TENS',
    cierreCotizacion: 'Cotiza un turno TENS para tu familiar',
    nombre: 'TENS a domicilio',
    titulo: 'TENS a domicilio en Santiago: valores y turnos',
    tituloSEO: 'TENS a domicilio en Santiago: valores y turnos',
    metaDescripcion:
      'Cotiza turnos TENS a domicilio en Santiago de 8 o 24 horas desde $60.000. Revisa alcance, disponibilidad por comuna y solicita una propuesta.',
    descripcion:
      'Apoyo técnico en el hogar para personas que necesitan cuidados definidos según su situación, horario y nivel de autonomía.',
    detalle:
      'El servicio de TENS a domicilio está orientado a personas que necesitan apoyo técnico, seguimiento de una rutina de cuidado o continuidad después de una hospitalización. El alcance se revisa antes de agendar.',
    cuandoContratar: [
      'Existe una indicación profesional vigente y la familia necesita apoyo para cumplirla en casa.',
      'La persona requiere controles o cuidados técnicos definidos, acordados con el equipo tratante.',
      'La familia necesita cubrir un turno diurno, nocturno o de 24 horas con apoyo TENS.',
      'Se busca una alternativa coordinada para una recuperación o una rutina de cuidado más exigente.',
    ],
    preguntas: [
      {
        pregunta: '¿Cuánto cuesta un turno TENS a domicilio en Santiago?',
        respuesta:
          'Los valores referenciales comienzan en $60.000 por un turno de 8 horas y $160.000 por 24 horas. La cotización final depende de la comuna, la fecha, la continuidad y el alcance del cuidado.',
      },
      {
        pregunta: '¿TENS y enfermera son lo mismo?',
        respuesta:
          'No. La TENS es personal técnico que trabaja bajo indicación y supervisión; la enfermera o enfermero es un profesional universitario que evalúa y asume cuidados de mayor complejidad.',
      },
      {
        pregunta: '¿Qué necesito indicar para cotizar TENS a domicilio?',
        respuesta:
          'Indica la comuna, el turno, las horas, la fecha estimada y las tareas o indicaciones que deben cubrirse. No es necesario enviar diagnósticos por el formulario.',
      },
    ],
    incluye: [
      'Turno TENS de 8 horas desde $60.000',
      'Turno TENS de 24 horas desde $160.000',
      'Apoyo en rutinas y cuidados acordados',
      'Coordinación con la familia y orientación antes de comenzar',
    ],
    valor: 'Los valores son referenciales y se confirman antes de agendar.',
  },
  {
    slug: 'enfermeria-a-domicilio',
    cotizacion: 'enfermera',
    ctaCotizacion: 'Cotizar enfermería',
    cierreCotizacion: 'Cotiza enfermería a domicilio para tu familiar',
    nombre: 'Enfermería a domicilio',
    titulo: 'Enfermera a domicilio en Santiago: atenciones y precios',
    tituloSEO: 'Enfermera a domicilio en Santiago: atenciones y precios',
    metaDescripcion:
      'Cotiza enfermera a domicilio en Santiago para controles, curaciones, hidratación o cuidados paliativos. Revisa valores referenciales y solicita disponibilidad.',
    descripcion:
      'Atenciones y procedimientos de enfermería a domicilio, sujetos a evaluación previa, indicación y disponibilidad profesional.',
    detalle:
      'La atención de enfermería a domicilio se utiliza cuando la situación requiere evaluación profesional, procedimientos o cuidados de mayor complejidad. Aeterna Care revisa la indicación, la disponibilidad y el alcance antes de cotizar.',
    cuandoContratar: [
      'Necesitas un control o una atención indicada por el equipo de salud tratante.',
      'La persona requiere curaciones, hidratación u otro procedimiento de enfermería en casa.',
      'Existe un cuidado de mayor complejidad que necesita evaluación y seguimiento profesional.',
      'La familia requiere coordinar una atención domiciliaria con disponibilidad confirmada.',
    ],
    preguntas: [
      {
        pregunta: '¿Cuánto cuesta una enfermera a domicilio en Santiago?',
        respuesta:
          'Los valores referenciales comienzan en $15.000 para control de signos vitales, $22.000 para curaciones y $45.000 para hidratación EV. El valor final depende de la atención, la comuna y la disponibilidad.',
      },
      {
        pregunta: '¿Cuándo necesito una enfermera en vez de una TENS?',
        respuesta:
          'Cuando se requiere evaluación profesional, coordinación con el equipo tratante o procedimientos de mayor complejidad. Una TENS desarrolla cuidados técnicos bajo indicación y supervisión.',
      },
      {
        pregunta: '¿Puedo cotizar una atención de enfermería sin diagnóstico?',
        respuesta:
          'Sí. Puedes indicar el tipo de atención solicitado, la comuna y el horario. El equipo confirmará qué información adicional necesita para evaluar el servicio.',
      },
    ],
    incluye: [
      'Control de signos vitales desde $15.000',
      'Curaciones simples y avanzadas desde $22.000',
      'Hidratación EV domiciliaria desde $45.000',
      'Cuidados paliativos avanzados desde $70.000',
    ],
    valor: 'Cada atención se evalúa previamente para confirmar alcance, disponibilidad y valor final.',
  },
  {
    slug: 'tecnicos-kinesiologos-a-domicilio',
    cotizacion: 'kinesiologo',
    ctaCotizacion: 'Cotizar kinesiología',
    cierreCotizacion: 'Cotiza kinesiología a domicilio para tu familiar',
    nombre: 'Técnicos kinesiólogos',
    titulo: 'Técnicos kinesiólogos a domicilio',
    tituloSEO: 'Kinesiología a domicilio en Santiago',
    metaDescripcion:
      'Cotiza apoyo kinesiológico a domicilio en Santiago para movilidad y recuperación. Revisa cobertura, disponibilidad y solicita una propuesta.',
    descripcion:
      'Apoyo domiciliario en movilidad y recuperación, coordinado según la evaluación y las necesidades de cada paciente.',
    detalle:
      'El apoyo kinesiológico a domicilio se coordina después de revisar las necesidades de movilidad, recuperación y autonomía de la persona. La disponibilidad y el alcance se confirman antes de la atención.',
    cuandoContratar: [
      'La persona necesita apoyo para mantener o recuperar movilidad en casa.',
      'La familia busca continuidad domiciliaria después de una evaluación profesional.',
      'Se requiere coordinar ejercicios o apoyos de movilidad con la rutina del hogar.',
      'El caso necesita una atención organizada según comuna, frecuencia y disponibilidad.',
    ],
    preguntas: [
      {
        pregunta: '¿Cómo cotizar una atención kinesiológica a domicilio?',
        respuesta:
          'Indica la comuna, el objetivo del apoyo, la frecuencia estimada y la disponibilidad requerida. El equipo revisará el alcance antes de confirmar una propuesta.',
      },
      {
        pregunta: '¿Atienden personas con movilidad reducida?',
        respuesta:
          'Sí. La atención se coordina según la evaluación, las condiciones del hogar y los objetivos de movilidad de la persona.',
      },
      {
        pregunta: '¿La atención kinesiológica reemplaza una evaluación médica?',
        respuesta:
          'No. El servicio domiciliario no reemplaza la evaluación o indicación del profesional de salud correspondiente.',
      },
    ],
    incluye: [
      'Atención domiciliaria según evaluación del caso',
      'Apoyo en movilidad y recuperación',
      'Coordinación con la familia sobre horarios y necesidades',
      'Orientación previa antes de agendar',
    ],
    valor: 'Valor y disponibilidad: consultar por comuna y horario.',
  },
];

export function paginaComuna(nombre: string) {
  return paginasComunas.find((pagina) => pagina.nombre === nombre);
}
