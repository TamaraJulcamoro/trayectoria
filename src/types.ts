export type FrequencyOption = 'siempre' | 'ocasionalmente' | 'casi_nunca' | '';

export type LivesWithOption = 'madre' | 'padre' | 'otro';

export type FamilyImpactOption =
  | 'aprendizajes_y_comportamiento'
  | 'comportamiento'
  | 'no_afectado'
  | '';

export type GradeLevel = 'AD' | 'A' | 'B' | 'C' | '';

export type LearningAreaKey =
  | 'matematica'
  | 'comunicacion'
  | 'personalSocial'
  | 'cienciaTecnologia'
  | 'ingles'
  | 'arte'
  | 'educacionFisica'
  | 'educacionReligiosa'
  | 'otras';

export interface LearningAreaEntry {
  calificacion: GradeLevel;
  descripcion: string;
}

export interface StudentRecord {
  id: string;
  orderNumber: number;
  createdAt: string;
  updatedAt: string;

  // I. DATOS GENERALES
  datosGenerales: {
    anio: string; // e.g. "2026"
    nombresApellidos: string;
    edad: string;
    gradoCursado: string;
    hermanosYLugar: string;
  };

  // II. ESTUDIANTE Y FAMILIA
  estudianteYFamilia: {
    viveCon: LivesWithOption[];
    viveConObs: string;
    participaActividades: FrequencyOption;
    participaActividadesObs: string;
    comunicacionFluida: FrequencyOption;
    comunicacionFluidaObs: string;
    situacionFamiliarAfecta: FamilyImpactOption;
    situacionFamiliarAfectaObs: string;
    apoyoEspecifico: FrequencyOption;
    apoyoEspecificoObs: string;
  };

  // III. ESTUDIANTE
  estudiante: {
    fortalezas: string;
    debilidades: string;
    relacionCompaneros: string;
  };

  // IV. ESTUDIANTE Y APRENDIZAJE
  aprendizaje: Record<LearningAreaKey, LearningAreaEntry>;

  // V. REPORTE DE ASISTENCIA Y PUNTUALIDAD
  asistencia: {
    asisteRegularmente: FrequencyOption;
    asisteRegularmenteDesc: string;
    llegaPuntualmente: FrequencyOption;
    llegaPuntualmenteDesc: string;
    justificaFaltas: FrequencyOption;
    justificaFaltasDesc: string;
  };

  // VI. NOTA DE CONDUCTA
  conducta: {
    nota: string;
    descripcion: string;
  };

  // VII. BARRERAS Y APOYOS EDUCATIVOS
  barrerasYApoyos: {
    barrera: string;
    apoyo: string;
  };

  // VIII. RECOMENDACIONES PARA EL NUEVO GRADO
  recomendaciones: string;
}

export type PageNumberingMode = 'ficha' | 'norma';
export type MarkStyle = 'x' | 'check' | 'highlight_x';
export type DensityMode = 'auto' | 'normal' | 'compact';

export interface AppSettings {
  normaTitulo: string;
  normaDescripcion: string;
  codigo: string;
  anioDefecto: string;
  gradoDefecto: string;
  institucionEducativa: string;
  pageNumbering: PageNumberingMode;
  markStyle: MarkStyle;
  densityMode: DensityMode;
  visibleAreas: LearningAreaKey[];
  customLogoDataUrl: string | null;
}

export interface BackupPayload {
  version: number;
  exportedAt: string;
  settings: AppSettings;
  students: StudentRecord[];
}
