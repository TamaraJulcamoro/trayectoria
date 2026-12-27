import { AppSettings, LearningAreaKey, StudentRecord } from './types';

export const LEARNING_AREAS: { key: LearningAreaKey; label: string }[] = [
  { key: 'matematica', label: 'Matemática' },
  { key: 'comunicacion', label: 'Comunicación' },
  { key: 'personalSocial', label: 'Personal Social' },
  { key: 'cienciaTecnologia', label: 'Ciencia y Tecnología' },
  { key: 'ingles', label: 'Inglés' },
  { key: 'arte', label: 'Arte' },
  { key: 'educacionFisica', label: 'Educación Física' },
  { key: 'otras', label: 'Otras' },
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
  markStyle: 'highlight_x',
  customLogoDataUrl: null,
};

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `stu_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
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
    aprendizaje: {
      matematica: { calificacion: '', descripcion: '' },
      comunicacion: { calificacion: '', descripcion: '' },
      personalSocial: { calificacion: '', descripcion: '' },
      cienciaTecnologia: { calificacion: '', descripcion: '' },
      ingles: { calificacion: '', descripcion: '' },
      arte: { calificacion: '', descripcion: '' },
      educacionFisica: { calificacion: '', descripcion: '' },
      otras: { calificacion: '', descripcion: '' },
    },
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
      edad: '9 años',
      gradoCursado: '4° grado de Primaria',
      hermanosYLugar: '2 hermanos, ocupa el 1.° lugar',
    },
    estudianteYFamilia: {
      viveCon: ['madre', 'padre'],
      viveConObs: 'Vive con ambos padres y su hermana menor.',
      participaActividades: 'siempre',
      participaActividadesObs: 'Asiste puntualmente a reuniones y jornadas.',
      comunicacionFluida: 'siempre',
      comunicacionFluidaObs: 'Responde oportunamente por cuaderno de control y WhatsApp.',
      situacionFamiliarAfecta: 'no_afectado',
      situacionFamiliarAfectaObs: 'Entorno familiar estable y afectuoso.',
      apoyoEspecifico: 'siempre',
      apoyoEspecificoObs: 'Acompañan diariamente en la lectura y tareas.',
    },
    estudiante: {
      fortalezas:
        'Estudiante participativo, curioso y solidario. Destaca en el trabajo colaborativo, razonamiento matemático y actividades artísticas.',
      debilidades:
        'En ocasiones se apresura al redactar textos extensos y requiere recordar la revisión de ortografía y puntuación antes de entregar.',
      relacionCompaneros:
        'Mantiene una relación respetuosa y cordial con sus compañeros en el aula y en los recreos; promueve la integración durante los juegos grupales.',
    },
    aprendizaje: {
      matematica: {
        calificacion: 'AD',
        descripcion: 'Resuelve problemas de cantidad y regularidad aplicando diversas estrategias.',
      },
      comunicacion: {
        calificacion: 'A',
        descripcion: 'Comprende textos narrativos e informativos; produce textos coherentes.',
      },
      personalSocial: {
        calificacion: 'A',
        descripcion: 'Convive democráticamente y cumple los acuerdos establecidos en el aula.',
      },
      cienciaTecnologia: {
        calificacion: 'A',
        descripcion: 'Indaga mediante preguntas y registra observaciones con apoyo de esquemas.',
      },
      ingles: {
        calificacion: 'A',
        descripcion: 'Reconoce y emplea vocabulario básico en diálogos cotidianos breves.',
      },
      arte: {
        calificacion: 'AD',
        descripcion: 'Se expresa con creatividad mediante técnicas gráfico-plásticas y musicales.',
      },
      educacionFisica: {
        calificacion: 'A',
        descripcion: 'Participa activamente respetando las reglas y cuidando su salud.',
      },
      otras: {
        calificacion: 'A',
        descripcion: 'Demuestra responsabilidad en Educación Religiosa y taller de lectura.',
      },
    },
    asistencia: {
      asisteRegularmente: 'siempre',
      asisteRegularmenteDesc: 'Asistencia continua durante todo el año escolar.',
      llegaPuntualmente: 'siempre',
      llegaPuntualmenteDesc: 'Ingresa al aula antes del toque de campana.',
      justificaFaltas: 'siempre',
      justificaFaltasDesc: 'En sus 2 inasistencias por salud presentó constancia médica.',
    },
    conducta: {
      nota: 'A',
      descripcion:
        'Evidencia respeto hacia docentes y compañeros, practica la escucha activa y cuida los materiales del aula.',
    },
    barrerasYApoyos: {
      barrera: 'No se identifican barreras educativas significativas durante el periodo escolar.',
      apoyo: 'Continuar brindando retos en matemática y acompañamiento en revisión ortográfica.',
    },
    recomendaciones:
      'Fortalecer el hábito de relectura y autocorrección en la producción de textos. Fomentar su liderazgo positivo en proyectos colaborativos y mantener la comunicación fluida con la familia.',
  };
}

export function calculateCompletion(student: StudentRecord): {
  filled: number;
  total: number;
  percent: number;
} {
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
    ...LEARNING_AREAS.slice(0, 7).map(
      (area) =>
        student.aprendizaje[area.key].calificacion !== '' ||
        student.aprendizaje[area.key].descripcion.trim().length > 0
    ),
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
    'Participa activamente en clase, muestra interés por aprender y trabaja con entusiasmo en equipo.',
    'Estudiante responsable, perseverante y organizado con sus útiles y tareas escolares.',
    'Destaca por su creatividad, buena expresión oral y disposición para ayudar a sus compañeros.',
  ],
  debilidades: [
    'Necesita reforzar la atención sostenida durante las explicaciones y organizar mejor su tiempo.',
    'Requiere fortalecer la seguridad al participar en público y revisar sus trabajos antes de entregarlos.',
    'Presenta dificultad puntual en comprensión lectora inferencial y resolución de problemas de dos etapas.',
  ],
  relacionCompaneros: [
    'Mantiene una relación cordial, respetuosa y solidaria con sus compañeros en el aula y los recreos.',
    'Se integra adecuadamente en los grupos de trabajo; en ocasiones requiere orientación para resolver desacuerdos.',
    'Es un estudiante tranquilo que se lleva bien con su grupo cercano; se sugiere fomentar mayor integración grupal.',
  ],
  conductaDesc: [
    'Respeta las normas de convivencia, trata con amabilidad a sus compañeros y obedece las indicaciones docentes.',
    'Muestra buena conducta en general; requiere recordatorios ocasionales para mantener el silencio en actividades individuales.',
    'Demuestra responsabilidad, honestidad y empatía dentro y fuera del aula.',
  ],
  barrera: [
    'No se identifican barreras educativas significativas durante el año escolar.',
    'Barrera metodológica: requiere apoyos visuales, consignas breves y mayor tiempo en actividades escritas.',
    'Barrera socioemocional/familiar: inasistencias ocasionales o limitado acompañamiento en casa.',
  ],
  apoyo: [
    'Continuar con acompañamiento regular en aula y comunicación constante con la familia.',
    'Brindar retroalimentación personalizada, esquemas visuales y actividades graduadas según su ritmo.',
    'Implementar refuerzo escolar en lectura comprensiva y cálculo básico, junto con seguimiento familiar.',
  ],
  recomendaciones: [
    'Mantener el hábito de lectura diaria en casa y reforzar las áreas donde requiera mayor práctica.',
    'Promover estrategias de autonomía, organización de tareas y participación oral en el nuevo grado.',
    'Realizar seguimiento cercano a su asistencia y puntualidad, manteniendo reuniones periódicas con la familia.',
  ],
};
