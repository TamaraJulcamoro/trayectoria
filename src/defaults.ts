import { AppSettings, LearningAreaKey, StudentRecord } from './types';

export const LEARNING_AREAS: { key: LearningAreaKey; label: string }[] = [
  { key: 'matematica', label: 'Matemática' },
  { key: 'comunicacion', label: 'Comunicación' },
  { key: 'personalSocial', label: 'Personal Social' },
  { key: 'cienciaTecnologia', label: 'Ciencia y Tecnología' },
  { key: 'ingles', label: 'Inglés' },
  { key: 'arte', label: 'Arte' },
  { key: 'educacionFisica', label: 'Educación Física' },
  { key: 'educacionReligiosa', label: 'Educación Religiosa' },
  { key: 'otras', label: 'Otras' },
];

export const DEFAULT_VISIBLE_AREAS: LearningAreaKey[] = [
  'matematica',
  'comunicacion',
  'personalSocial',
  'cienciaTecnologia',
  'ingles',
  'arte',
  'educacionFisica',
  'otras',
];

export const DEFAULT_SETTINGS: AppSettings = {
  normaTitulo: 'NORMA TÉCNICA',
  normaDescripcion:
    'NORMA TÉCNICA QUE REGULA EL AÑO ESCOLAR 2027 EN LAS INSTITUCIONES Y PROGRAMAS EDUCATIVOS PÚBLICOS Y PRIVADOS DE LA EDUCACIÓN BÁSICA',
  codigo: '-',
  anioDefecto: '2026',
  gradoDefecto: '',
  institucionEducativa: '',
  pageNumbering: 'ficha',
  markStyle: 'x',
  densityMode: 'auto',
  visibleAreas: DEFAULT_VISIBLE_AREAS,
  customLogoDataUrl: null,
};

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `stu_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createEmptyAprendizaje(): StudentRecord['aprendizaje'] {
  return {
    matematica: { calificacion: '', descripcion: '' },
    comunicacion: { calificacion: '', descripcion: '' },
    personalSocial: { calificacion: '', descripcion: '' },
    cienciaTecnologia: { calificacion: '', descripcion: '' },
    ingles: { calificacion: '', descripcion: '' },
    arte: { calificacion: '', descripcion: '' },
    educacionFisica: { calificacion: '', descripcion: '' },
    educacionReligiosa: { calificacion: '', descripcion: '' },
    otras: { calificacion: '', descripcion: '' },
  };
}

export function createEmptyStudent(
  orderNumber: number,
  settings: AppSettings,
  nombresApellidos = ''
): StudentRecord {
  const now = new Date().toISOString();
  return {
    id: createId(),
    orderNumber,
    createdAt: now,
    updatedAt: now,
    datosGenerales: {
      anio: settings.anioDefecto || '2026',
      nombresApellidos,
      edad: '',
      gradoCursado: settings.gradoDefecto || '',
      hermanosYLugar: '',
    },
    estudianteYFamilia: {
      viveCon: [],
      viveConObs: '',
      participaActividades: '',
      participaActividadesObs: '',
      comunicacionFluida: '',
      comunicacionFluidaObs: '',
      situacionFamiliarAfecta: '',
      situacionFamiliarAfectaObs: '',
      apoyoEspecifico: '',
      apoyoEspecificoObs: '',
    },
    estudiante: {
      fortalezas: '',
      debilidades: '',
      relacionCompaneros: '',
    },
    aprendizaje: createEmptyAprendizaje(),
    asistencia: {
      asisteRegularmente: '',
      asisteRegularmenteDesc: '',
      llegaPuntualmente: '',
      llegaPuntualmenteDesc: '',
      justificaFaltas: '',
      justificaFaltasDesc: '',
    },
    conducta: {
      nota: '',
      descripcion: '',
    },
    barrerasYApoyos: {
      barrera: '',
      apoyo: '',
    },
    recomendaciones: '',
  };
}

export const AREA_ACHIEVEMENT_TEMPLATES: Partial<Record<LearningAreaKey, string>> = {
  matematica:
    'Resuelve problemas con números naturales hasta 99, comprende el valor posicional y aplica la adición y sustracción. Reconoce patrones, figuras y datos sencillos.',
  comunicacion:
    'Se expresa oralmente con claridad, comprende textos breves y escribe ideas ordenadas según el propósito y el destinatario.',
  personalSocial:
    'Reconoce sus características y emociones, participa respetando acuerdos y normas, y reconoce la convivencia y las actividades de su familia y comunidad.',
  cienciaTecnologia:
    'Formula preguntas sencillas, observa y compara fenómenos cercanos, y comprende nociones básicas sobre seres vivos, materia, energía, biodiversidad y Tierra.',
  arte:
    'Explora formas, colores y sonidos, crea proyectos sencillos y reconoce manifestaciones culturales de su entorno.',
  educacionFisica:
    'Mejora su equilibrio, coordinación y orientación espacial, y reconoce la actividad física como parte de su salud.',
  educacionReligiosa:
    'Valora la amistad, reconoce relatos bíblicos y el ejemplo de Jesús, y expresa agradecimiento y cuidado por la vida.',
  otras:
    'Valora la amistad, reconoce relatos bíblicos y el ejemplo de Jesús, y expresa agradecimiento y cuidado por la vida.',
  ingles:
    'Reconoce vocabulario básico y expresiones sencillas en saludos, colores, números y objetos del aula.',
};

export const AREA_ACHIEVEMENT_OPTIONS: Partial<Record<LearningAreaKey, string[]>> = {
  matematica: [
    'Resuelve problemas de números, operaciones y cálculo con números naturales de hasta dos cifras. Comprende el valor posicional y aplica estrategias de adición y sustracción.',
    'Reconoce patrones, figuras y cuerpos geométricos, ubica objetos en el plano y compara longitudes, superficies, capacidades y tiempos usando unidades convencionales y no convencionales.',
    'Lee, escribe y ordena números naturales hasta 99; resuelve situaciones aditivas y comprende nociones iniciales de doble y triple. Interpreta datos sencillos y continúa patrones.',
  ],
  comunicacion: [
    'Se expresa oralmente con claridad, narra experiencias y mantiene el tema. Lee palabras y oraciones con mayor fluidez y comprende información explícita de cuentos y textos cortos.',
    'Participa en conversaciones, responde preguntas y opina sobre textos. Identifica ideas principales y deduce información sencilla en cuentos, afiches y noticias.',
    'Planifica textos según su propósito y destinatario y redacta textos breves narrativos, descriptivos o instructivos con ideas ordenadas.',
  ],
  personalSocial: [
    'Reconoce sus características, cualidades y gustos; expresa emociones y participa respetando acuerdos de convivencia y normas del aula.',
    'Identifica rasgos culturales de su familia y comunidad, cumple responsabilidades, resuelve conflictos con apoyo y participa en tareas colectivas.',
    'Ordena hechos de su historia personal y local, se orienta en su entorno, reconoce problemas ambientales y propone acciones de cuidado.',
  ],
  cienciaTecnologia: [
    'Formula preguntas sencillas, propone respuestas y realiza observaciones y comparaciones.',
    'Comprende nociones sobre seres vivos, materia, energía, biodiversidad y Tierra, y las relaciona con situaciones cotidianas.',
    'Participa en actividades prácticas y elabora modelos sencillos sobre su entorno.',
  ],
  ingles: [
    'Reconoce y utiliza vocabulario básico y expresiones sencillas de saludos, colores, números y objetos del aula.',
    'Comprende mensajes breves relacionados con situaciones cotidianas y responde oralmente con palabras o frases sencillas.',
    'Identifica palabras clave e imágenes en textos breves y representa vocabulario básico mediante dibujos o palabras.',
  ],
  arte: [
    'Explora líneas, formas, colores y sonidos, reconoce manifestaciones culturales cercanas y aprecia las creaciones de sus compañeros.',
    'Crea dibujos, pinturas, collages o modelados representando emociones, personajes o escenas cotidianas.',
    'Organiza sus materiales y tiempos, explica cómo realizó su trabajo y propone cambios para mejorar sus proyectos.',
  ],
  educacionFisica: [
    'Mejora su equilibrio, coordinación y orientación espacial en actividades motrices variadas.',
    'Participa con entusiasmo en juegos y ejercicios, respeta las reglas y colabora con sus compañeros.',
    'Reconoce la importancia de la actividad física para su salud y realiza movimientos con mayor seguridad y control.',
  ],
  educacionReligiosa: [
    'Reconoce el amor y la alianza de Dios en relatos bíblicos y valora el ejemplo de Jesús en su vida cotidiana.',
    'Expresa su amistad y agradecimiento mediante la oración, comprende el perdón y participa con respeto en actividades comunitarias.',
    'Cuida y respeta la vida y reconoce a la Iglesia como una comunidad que ayuda y acompaña.',
  ],
  otras: [
    'Valora la amistad y construye su identidad a partir de relatos cercanos y valores básicos.',
    'Reconoce el amor y la alianza de Dios en relatos bíblicos y el ejemplo de Jesús.',
    'Agradece mediante la oración, comprende el perdón, cuida la vida y reconoce a la Iglesia como comunidad de ayuda.',
  ],
};

export function createSampleStudent(settings: AppSettings): StudentRecord {
  const now = new Date().toISOString();
  return {
    id: 'sample-student-1',
    orderNumber: 1,
    createdAt: now,
    updatedAt: now,
    datosGenerales: {
      anio: settings.anioDefecto || '2026',
      nombresApellidos: 'QUISPE FLORES, Mateo Alejandro (Ejemplo)',
      edad: '08 años',
      gradoCursado: 'Segundo',
      hermanosYLugar: 'Hijo único',
    },
    estudianteYFamilia: {
      viveCon: ['madre', 'padre'],
      viveConObs: '',
      participaActividades: 'siempre',
      participaActividadesObs: '',
      comunicacionFluida: 'siempre',
      comunicacionFluidaObs: '',
      situacionFamiliarAfecta: 'no_afectado',
      situacionFamiliarAfectaObs: '',
      apoyoEspecifico: 'siempre',
      apoyoEspecificoObs: '',
    },
    estudiante: {
      fortalezas:
        'Realiza las actividades propuestas de manera oportuna, respeta los acuerdos, es responsable, participativo, muestra interés por las actividades académicas, se motiva con actividades prácticas y vivenciales.',
      debilidades:
        'Se distrae con facilidad; en ocasiones es necesario repetir las indicaciones para comprender completamente.',
      relacionCompaneros:
        'Es comunicativo, sociable y muy juguetón con sus compañeros en el aula y en los recreos.',
    },
    aprendizaje: {
      matematica: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.matematica || '',
      },
      comunicacion: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.comunicacion || '',
      },
      personalSocial: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.personalSocial || '',
      },
      cienciaTecnologia: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.cienciaTecnologia || '',
      },
      ingles: { calificacion: '', descripcion: '' },
      arte: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.arte || '',
      },
      educacionFisica: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.educacionFisica || '',
      },
      educacionReligiosa: {
        calificacion: 'A',
        descripcion: AREA_ACHIEVEMENT_TEMPLATES.educacionReligiosa || '',
      },
      otras: { calificacion: '', descripcion: '' },
    },
    asistencia: {
      asisteRegularmente: 'siempre',
      asisteRegularmenteDesc: '',
      llegaPuntualmente: 'siempre',
      llegaPuntualmenteDesc: '',
      justificaFaltas: 'siempre',
      justificaFaltasDesc: '',
    },
    conducta: {
      nota: 'A',
      descripcion:
        'Muestra respeto hacia sus compañeros y docentes, cumple las normas de convivencia del aula y participa con entusiasmo en las actividades grupales. Cuida sus materiales y solicita ayuda de forma adecuada.',
    },
    barrerasYApoyos: {
      barrera: 'Se distrae con facilidad.',
      apoyo: 'Es necesario crear actividades dinámicas que despierten el interés del estudiante.',
    },
    recomendaciones: 'Continuar con actividades prácticas y participativas que despierten el interés del estudiante.',
  };
}

export function calculateCompletion(
  student: StudentRecord,
  visibleAreas: LearningAreaKey[] = DEFAULT_VISIBLE_AREAS
): {
  filled: number;
  total: number;
  percent: number;
} {
  const areaKeys = visibleAreas.length > 0 ? visibleAreas : DEFAULT_VISIBLE_AREAS;
  const checks: boolean[] = [
    student.datosGenerales.nombresApellidos.trim().length > 0,
    student.datosGenerales.edad.trim().length > 0,
    student.datosGenerales.gradoCursado.trim().length > 0,
    student.datosGenerales.hermanosYLugar.trim().length > 0,
    student.estudianteYFamilia.viveCon.length > 0,
    student.estudianteYFamilia.participaActividades !== '',
    student.estudianteYFamilia.comunicacionFluida !== '',
    student.estudianteYFamilia.situacionFamiliarAfecta !== '',
    student.estudianteYFamilia.apoyoEspecifico !== '',
    student.estudiante.fortalezas.trim().length > 0,
    student.estudiante.debilidades.trim().length > 0,
    student.estudiante.relacionCompaneros.trim().length > 0,
    ...areaKeys.map((key) => {
      const entry = student.aprendizaje[key];
      return !!entry && (entry.calificacion !== '' || entry.descripcion.trim().length > 0);
    }),
    student.asistencia.asisteRegularmente !== '',
    student.asistencia.llegaPuntualmente !== '',
    student.asistencia.justificaFaltas !== '',
    student.conducta.nota.trim().length > 0 || student.conducta.descripcion.trim().length > 0,
    student.barrerasYApoyos.barrera.trim().length > 0,
    student.barrerasYApoyos.apoyo.trim().length > 0,
    student.recomendaciones.trim().length > 0,
  ];
  const filled = checks.filter(Boolean).length;
  const total = checks.length;
  return { filled, total, percent: Math.round((filled / total) * 100) };
}

export const QUICK_TEMPLATES = {
  fortalezas: [
    'Realiza las actividades propuestas de manera oportuna, respeta los acuerdos, es responsable, participativo, muestra interés por las actividades académicas y se motiva con actividades prácticas y vivenciales.',
    'Participa activamente en clase, muestra interés por aprender y trabaja con entusiasmo en equipo.',
    'Destaca por su creatividad, buena expresión oral y disposición para ayudar a sus compañeros.',
  ],
  debilidades: [
    'Se distrae con facilidad; es necesario repetir las indicaciones en varias oportunidades para comprender.',
    'Necesita reforzar la atención sostenida durante las explicaciones y organizar mejor su tiempo.',
    'Presenta dificultad puntual en comprensión lectora inferencial y resolución de problemas de dos etapas.',
  ],
  relacionCompaneros: [
    'Es comunicativo, sociable y muy juguetón con sus compañeros en el aula y en los recreos.',
    'Mantiene una relación cordial, respetuosa y solidaria con sus compañeros en el aula y los recreos.',
    'Se integra adecuadamente en los grupos de trabajo; en ocasiones requiere orientación para resolver desacuerdos.',
  ],
  conductaDesc: [
    'Muestra respeto hacia sus compañeros y docentes, cumple las normas de convivencia del aula y participa con entusiasmo en las actividades grupales. Cuida sus materiales y solicita ayuda de forma adecuada.',
    'Respeta las normas de convivencia, trata con amabilidad a sus compañeros y obedece las indicaciones docentes.',
    'Muestra buena conducta en general; requiere recordatorios ocasionales para mantener la concentración.',
  ],
  barrera: [
    'Se distrae con facilidad.',
    'No se identifican barreras educativas significativas durante el año escolar.',
    'Barrera metodológica: requiere apoyos visuales, consignas breves y mayor tiempo en actividades escritas.',
  ],
  apoyo: [
    'Es necesario crear actividades dinámicas que despierten el interés del estudiante.',
    'Continuar con acompañamiento regular en aula y comunicación constante con la familia.',
    'Brindar retroalimentación personalizada, esquemas visuales y actividades graduadas según su ritmo.',
  ],
  recomendaciones: [
    'Continuar con actividades que despierten el interés del estudiante.',
    'Mantener el hábito de lectura diaria en casa y reforzar las áreas donde requiera mayor práctica.',
    'Promover estrategias de autonomía, organización de tareas y participación oral en el nuevo grado.',
  ],
};
