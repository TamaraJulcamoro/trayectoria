import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CopyCheck,
  Sparkles,
  Check,
  User,
  Users,
  HeartHandshake,
  BookOpen,
  CalendarCheck,
  Award,
  ShieldAlert,
  Lightbulb,
} from 'lucide-react';
import {
  FamilyImpactOption,
  FrequencyOption,
  GradeLevel,
  LearningAreaKey,
  LivesWithOption,
  StudentRecord,
} from '../types';
import {
  AREA_ACHIEVEMENT_TEMPLATES,
  AREA_ACHIEVEMENT_OPTIONS,
  LEARNING_AREAS,
  QUICK_TEMPLATES,
  calculateCompletion,
} from '../defaults';

interface FichaEditorFormProps {
  student: StudentRecord;
  studentIndex: number;
  totalStudents: number;
  visibleAreas: LearningAreaKey[];
  onChange: (updated: StudentRecord) => void;
  onCopyAreasToAll: (source: StudentRecord['aprendizaje'], onlyEmpty: boolean) => void;
  onPrev: () => void;
  onNext: () => void;
}

const FREQUENCY_OPTIONS: { value: FrequencyOption; label: string }[] = [
  { value: 'siempre', label: 'Siempre' },
  { value: 'ocasionalmente', label: 'Ocasionalmente' },
  { value: 'casi_nunca', label: 'Casi Nunca' },
];

const LIVES_WITH_OPTIONS: { value: LivesWithOption; label: string }[] = [
  { value: 'madre', label: 'Madre' },
  { value: 'padre', label: 'Padre' },
  { value: 'otro', label: 'Otro familiar o cuidador' },
];

const FAMILY_IMPACT_OPTIONS: { value: FamilyImpactOption; label: string }[] = [
  {
    value: 'aprendizajes_y_comportamiento',
    label: 'Sí, en relación con sus aprendizajes y comportamiento',
  },
  { value: 'comportamiento', label: 'Sí, en relación con su comportamiento' },
  { value: 'no_afectado', label: 'No ha sido afectado' },
];

const GRADE_OPTIONS: GradeLevel[] = ['AD', 'A', 'B', 'C', ''];

const SECTIONS = [
  { id: 'sec-1', short: 'I. Datos', icon: User },
  { id: 'sec-2', short: 'II. Familia', icon: Users },
  { id: 'sec-3', short: 'III. Estudiante', icon: HeartHandshake },
  { id: 'sec-4', short: 'IV. Aprendizaje', icon: BookOpen },
  { id: 'sec-5', short: 'V. Asistencia', icon: CalendarCheck },
  { id: 'sec-6', short: 'VI. Conducta', icon: Award },
  { id: 'sec-7', short: 'VII. Barreras', icon: ShieldAlert },
  { id: 'sec-8', short: 'VIII. Recomend.', icon: Lightbulb },
];

const QuickTemplateButton: React.FC<{
  templates: string[];
  onPick: (text: string) => void;
}> = ({ templates, onPick }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1 text-[11px] font-medium text-red-700 hover:text-red-800 bg-red-50 hover:bg-red-100 px-2 py-0.5 rounded-md transition-colors cursor-pointer"
      >
        <Sparkles className="w-3 h-3" />
        Frases rápidas
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-20 space-y-1">
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Selecciona una frase sugerida
            </div>
            {templates.map((tpl, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  onPick(tpl);
                  setOpen(false);
                }}
                className="w-full text-left text-xs text-slate-700 hover:bg-red-50 hover:text-red-900 rounded-lg p-2 leading-snug transition-colors cursor-pointer"
              >
                {tpl}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const FichaEditorForm: React.FC<FichaEditorFormProps> = ({
  student,
  studentIndex,
  totalStudents,
  visibleAreas,
  onChange,
  onCopyAreasToAll,
  onPrev,
  onNext,
}) => {
  const { filled, total, percent } = calculateCompletion(student, visibleAreas);
  const [copiedBanner, setCopiedBanner] = useState(false);

  const areasToShow = LEARNING_AREAS.filter((a) => visibleAreas.includes(a.key));
  const activeAreas = areasToShow.length > 0 ? areasToShow : LEARNING_AREAS.slice(0, 7);

  const patch = (updater: (prev: StudentRecord) => StudentRecord) => {
    const next = updater(student);
    onChange({ ...next, updatedAt: new Date().toISOString() });
  };

  const toggleLivesWith = (opt: LivesWithOption) => {
    patch((prev) => {
      const exists = prev.estudianteYFamilia.viveCon.includes(opt);
      return {
        ...prev,
        estudianteYFamilia: {
          ...prev.estudianteYFamilia,
          viveCon: exists
            ? prev.estudianteYFamilia.viveCon.filter((v) => v !== opt)
            : [...prev.estudianteYFamilia.viveCon, opt],
        },
      };
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const setLearningArea = (
    key: LearningAreaKey,
    field: 'calificacion' | 'descripcion',
    value: string
  ) => {
    patch((prev) => ({
      ...prev,
      aprendizaje: {
        ...prev.aprendizaje,
        [key]: {
          ...prev.aprendizaje[key],
          [field]: value,
        },
      },
    }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Top sticky progress & nav pills */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-900 text-white shrink-0">
                #{student.orderNumber}
              </span>
              <h2 className="font-bold text-sm text-slate-900 truncate">
                {student.datosGenerales.nombresApellidos.trim() || 'Nuevo estudiante'}
              </h2>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-28 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    percent === 100 ? 'bg-emerald-500' : 'bg-red-600'
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500">
                {filled}/{total} campos ({percent}%)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={studentIndex <= 0}
              onClick={onPrev}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-35 text-slate-700 cursor-pointer"
              title="Alumno anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-medium text-slate-500 px-1 tabular-nums">
              {studentIndex + 1}/{totalStudents}
            </span>
            <button
              type="button"
              disabled={studentIndex >= totalStudents - 1}
              onClick={onNext}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-35 text-slate-700 cursor-pointer"
              title="Siguiente alumno"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 no-scrollbar">
          {SECTIONS.map(({ id, short }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-800 text-slate-600 whitespace-nowrap transition-colors cursor-pointer"
            >
              {short}
            </button>
          ))}
        </div>
      </div>

      {/* Form body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-20">
        {/* SECTION I */}
        <section
          id="sec-1"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 scroll-mt-28"
        >
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <User className="w-4 h-4 text-red-700" />
            I. Datos Generales
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nombres y Apellidos
              </label>
              <input
                type="text"
                value={student.datosGenerales.nombresApellidos}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    datosGenerales: { ...p.datosGenerales, nombresApellidos: e.target.value },
                  }))
                }
                placeholder="Ej: PÉREZ GARCÍA, Lucía Fernanda"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Año (título ficha)
              </label>
              <input
                type="text"
                value={student.datosGenerales.anio}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    datosGenerales: { ...p.datosGenerales, anio: e.target.value },
                  }))
                }
                placeholder="2026"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Edad</label>
              <input
                type="text"
                value={student.datosGenerales.edad}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    datosGenerales: { ...p.datosGenerales, edad: e.target.value },
                  }))
                }
                placeholder="Ej: 9 años"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Grado cursado
              </label>
              <input
                type="text"
                value={student.datosGenerales.gradoCursado}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    datosGenerales: { ...p.datosGenerales, gradoCursado: e.target.value },
                  }))
                }
                placeholder="Ej: 4° de Primaria"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                N° de hermanos y lugar que ocupa
              </label>
              <input
                type="text"
                value={student.datosGenerales.hermanosYLugar}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    datosGenerales: { ...p.datosGenerales, hermanosYLugar: e.target.value },
                  }))
                }
                placeholder="Ej: 2 hermanos, 1.° lugar"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>
          </div>
        </section>

        {/* SECTION II */}
        <section
          id="sec-2"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4 scroll-mt-28"
        >
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Users className="w-4 h-4 text-red-700" />
            II. Estudiante y Familia
          </h3>

          {/* Item 1: multi-select */}
          <div className="space-y-2 pb-3 border-b border-slate-100">
            <div className="text-xs font-semibold text-slate-800">
              1. El estudiante vive con{' '}
              <span className="font-normal text-slate-500">(una o más alternativas)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {LIVES_WITH_OPTIONS.map((opt) => {
                const active = student.estudianteYFamilia.viveCon.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleLivesWith(opt.value)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={student.estudianteYFamilia.viveConObs}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudianteYFamilia: { ...p.estudianteYFamilia, viveConObs: e.target.value },
                }))
              }
              placeholder="Observaciones (opcional)..."
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          {/* Item 2 */}
          <div className="space-y-2 pb-3 border-b border-slate-100">
            <div className="text-xs font-semibold text-slate-800">
              2. La familia participa de las actividades del aula / la escuela{' '}
              <span className="font-normal text-slate-500">(sólo una)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {FREQUENCY_OPTIONS.map((opt) => {
                const active = student.estudianteYFamilia.participaActividades === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      patch((p) => ({
                        ...p,
                        estudianteYFamilia: {
                          ...p.estudianteYFamilia,
                          participaActividades: active ? '' : opt.value,
                        },
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={student.estudianteYFamilia.participaActividadesObs}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudianteYFamilia: {
                    ...p.estudianteYFamilia,
                    participaActividadesObs: e.target.value,
                  },
                }))
              }
              placeholder="Observaciones (opcional)..."
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          {/* Item 3 */}
          <div className="space-y-2 pb-3 border-b border-slate-100">
            <div className="text-xs font-semibold text-slate-800">
              3. Existe una comunicación fluida entre el docente y la familia{' '}
              <span className="font-normal text-slate-500">(sólo una)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {FREQUENCY_OPTIONS.map((opt) => {
                const active = student.estudianteYFamilia.comunicacionFluida === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      patch((p) => ({
                        ...p,
                        estudianteYFamilia: {
                          ...p.estudianteYFamilia,
                          comunicacionFluida: active ? '' : opt.value,
                        },
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={student.estudianteYFamilia.comunicacionFluidaObs}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudianteYFamilia: {
                    ...p.estudianteYFamilia,
                    comunicacionFluidaObs: e.target.value,
                  },
                }))
              }
              placeholder="Observaciones (opcional)..."
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          {/* Item 4 */}
          <div className="space-y-2 pb-3 border-b border-slate-100">
            <div className="text-xs font-semibold text-slate-800">
              4. La situación familiar ha afectado el desenvolvimiento del estudiante en la escuela{' '}
              <span className="font-normal text-slate-500">(sólo una)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {FAMILY_IMPACT_OPTIONS.map((opt) => {
                const active = student.estudianteYFamilia.situacionFamiliarAfecta === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      patch((p) => ({
                        ...p,
                        estudianteYFamilia: {
                          ...p.estudianteYFamilia,
                          situacionFamiliarAfecta: active ? '' : opt.value,
                        },
                      }))
                    }
                    className={`px-3 py-2 rounded-lg text-xs text-left font-medium border transition-all cursor-pointer leading-snug ${
                      active
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={student.estudianteYFamilia.situacionFamiliarAfectaObs}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudianteYFamilia: {
                    ...p.estudianteYFamilia,
                    situacionFamiliarAfectaObs: e.target.value,
                  },
                }))
              }
              placeholder="Observaciones (opcional)..."
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          {/* Item 5 */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-800">
              5. La familia brinda apoyo específico al estudiante en relación a su aprendizaje y comportamiento{' '}
              <span className="font-normal text-slate-500">(sólo una)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {FREQUENCY_OPTIONS.map((opt) => {
                const active = student.estudianteYFamilia.apoyoEspecifico === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      patch((p) => ({
                        ...p,
                        estudianteYFamilia: {
                          ...p.estudianteYFamilia,
                          apoyoEspecifico: active ? '' : opt.value,
                        },
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={student.estudianteYFamilia.apoyoEspecificoObs}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudianteYFamilia: {
                    ...p.estudianteYFamilia,
                    apoyoEspecificoObs: e.target.value,
                  },
                }))
              }
              placeholder="Observaciones (opcional)..."
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>
        </section>

        {/* SECTION III */}
        <section
          id="sec-3"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3.5 scroll-mt-28"
        >
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <HeartHandshake className="w-4 h-4 text-red-700" />
            III. Estudiante
          </h3>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Fortalezas, cualidades o intereses destacados
              </label>
              <QuickTemplateButton
                templates={QUICK_TEMPLATES.fortalezas}
                onPick={(txt) =>
                  patch((p) => ({ ...p, estudiante: { ...p.estudiante, fortalezas: txt } }))
                }
              />
            </div>
            <textarea
              rows={3}
              value={student.estudiante.fortalezas}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudiante: { ...p.estudiante, fortalezas: e.target.value },
                }))
              }
              placeholder="Describe las principales fortalezas e intereses..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Debilidades, limitaciones o necesidades (emocionales, físicas u otras)
              </label>
              <QuickTemplateButton
                templates={QUICK_TEMPLATES.debilidades}
                onPick={(txt) =>
                  patch((p) => ({ ...p, estudiante: { ...p.estudiante, debilidades: txt } }))
                }
              />
            </div>
            <textarea
              rows={3}
              value={student.estudiante.debilidades}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudiante: { ...p.estudiante, debilidades: e.target.value },
                }))
              }
              placeholder="Describe aspectos a fortalecer o necesidades identificadas..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Relación con sus compañeros (aula, recreos y otras actividades)
              </label>
              <QuickTemplateButton
                templates={QUICK_TEMPLATES.relacionCompaneros}
                onPick={(txt) =>
                  patch((p) => ({
                    ...p,
                    estudiante: { ...p.estudiante, relacionCompaneros: txt },
                  }))
                }
              />
            </div>
            <textarea
              rows={3}
              value={student.estudiante.relacionCompaneros}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  estudiante: { ...p.estudiante, relacionCompaneros: e.target.value },
                }))
              }
              placeholder="Describe cómo interactúa con sus compañeros..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>
        </section>

        {/* SECTION IV */}
        <section
          id="sec-4"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 scroll-mt-28"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-red-700" />
              IV. Estudiante y Aprendizaje
            </h3>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  patch((prev) => {
                    const nextApr = { ...prev.aprendizaje };
                    activeAreas.forEach(({ key }) => {
                      const tpl = AREA_ACHIEVEMENT_TEMPLATES[key];
                      if (tpl && !nextApr[key]?.descripcion?.trim()) {
                        nextApr[key] = { ...nextApr[key], descripcion: tpl };
                      }
                    });
                    return { ...prev, aprendizaje: nextApr };
                  });
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-red-700 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                title="Rellenar las áreas vacías con descripciones modelo de Primaria"
              >
                <Sparkles className="w-3 h-3" />
                Llenar modelos
              </button>
              {totalStudents > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const ok = window.confirm(
                      '¿Copiar estas descripciones de logros a las áreas VACÍAS de los demás alumnos?\n\n(Aceptar = solo llenar donde falte texto. No borra notas ni textos ya escritos.)'
                    );
                    if (!ok) return;
                    onCopyAreasToAll(student.aprendizaje, true);
                    setCopiedBanner(true);
                    setTimeout(() => setCopiedBanner(false), 2000);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                  title="Copiar estas descripciones a los demás alumnos sin borrar lo ya escrito"
                >
                  <CopyCheck className="w-3 h-3" />
                  {copiedBanner ? '¡Copiado!' : 'Copiar a todos'}
                </button>
              )}
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Puedes escribir descripciones extensas por competencia. El PDF se ajusta
            automáticamente para que nada se corte al imprimir.
          </p>

          <div className="space-y-3">
            {activeAreas.map(({ key, label }) => {
              const entry = student.aprendizaje[key] ?? { calificacion: '', descripcion: '' };
              const template = AREA_ACHIEVEMENT_TEMPLATES[key];
              const alternatives = AREA_ACHIEVEMENT_OPTIONS[key] ?? [];
              return (
                <div
                  key={key}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800">{label}</span>
                      {template && (
                        <button
                          type="button"
                          onClick={() => setLearningArea(key, 'descripcion', template)}
                          className="text-[10px] font-medium text-red-700 hover:underline cursor-pointer"
                          title="Insertar descripción modelo de esta área"
                        >
                          Usar modelo
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {GRADE_OPTIONS.map((g) => {
                        const active = entry.calificacion === g;
                        return (
                          <button
                            key={g || 'none'}
                            type="button"
                            onClick={() => setLearningArea(key, 'calificacion', g)}
                            className={`px-2 py-0.5 text-[11px] font-bold rounded-md border transition-colors cursor-pointer ${
                              active
                                ? 'bg-red-700 border-red-700 text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {g || '—'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {alternatives.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-semibold text-slate-500">
                        Alternativas de descripción:
                      </div>
                      <div className="grid gap-1.5">
                        {alternatives.map((option, index) => (
                          <button
                            type="button"
                            key={`${key}-option-${index}`}
                            onClick={() => setLearningArea(key, 'descripcion', option)}
                            className="text-left text-[11px] leading-relaxed px-2.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Usar esta alternativa en la descripción"
                          >
                            <span className="font-bold text-red-700 mr-1">Opción {index + 1}:</span>
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <textarea
                    rows={entry.descripcion.length > 260 ? 5 : 3}
                    value={entry.descripcion}
                    onChange={(e) => setLearningArea(key, 'descripcion', e.target.value)}
                    placeholder={`Descripción de logros obtenidos en ${label}...`}
                    className="w-full px-2.5 py-2 text-xs leading-relaxed bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 resize-y"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION V */}
        <section
          id="sec-5"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3.5 scroll-mt-28"
        >
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <CalendarCheck className="w-4 h-4 text-red-700" />
            V. Reporte de Asistencia y Puntualidad
          </h3>

          {(
            [
              {
                label: 'El estudiante asiste a la escuela regularmente.',
                valKey: 'asisteRegularmente',
                descKey: 'asisteRegularmenteDesc',
                options: [
                  'Asiste de manera regular y mantiene una asistencia constante durante el periodo escolar.',
                  'Asiste a la escuela con regularidad, aunque presenta algunas faltas justificadas.',
                  'Presenta algunas dificultades de asistencia que deben ser consideradas y acompañadas.',
                ],
              },
              {
                label: 'El estudiante llega a la escuela puntualmente.',
                valKey: 'llegaPuntualmente',
                descKey: 'llegaPuntualmenteDesc',
                options: [
                  'Llega puntualmente a la institución educativa y cumple con el horario establecido.',
                  'Generalmente llega puntualmente; ocasionalmente presenta retrasos justificados.',
                  'Presenta retrasos ocasionales y requiere apoyo para mejorar su puntualidad.',
                ],
              },
              {
                label: 'Cuando el estudiante falta o llega tarde justifica su tardanza o inasistencias.',
                valKey: 'justificaFaltas',
                descKey: 'justificaFaltasDesc',
                options: [
                  'Justifica sus tardanzas o inasistencias mediante comunicación o documentos presentados por la familia.',
                  'Justifica algunas tardanzas o inasistencias; se requiere reforzar la comunicación familiar.',
                  'Ocasionalmente no comunica o presenta justificativos para sus tardanzas o inasistencias.',
                ],
              },
            ] as const
          ).map((item, idx) => (
            <div key={item.valKey} className="space-y-1.5 pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
              <div className="text-xs font-semibold text-slate-800">
                {idx + 1}. {item.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {FREQUENCY_OPTIONS.map((opt) => {
                  const active = student.asistencia[item.valKey] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        patch((p) => ({
                          ...p,
                          asistencia: {
                            ...p.asistencia,
                            [item.valKey]: active ? '' : opt.value,
                          },
                        }))
                      }
                      className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-red-700 border-red-700 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={student.asistencia[item.descKey]}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    asistencia: { ...p.asistencia, [item.descKey]: e.target.value },
                  }))
                }
                placeholder="Describa brevemente (opcional)..."
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
              <div className="space-y-1">
                <div className="text-[10px] font-semibold text-slate-500">
                  Alternativas para describir brevemente:
                </div>
                <div className="grid gap-1.5">
                  {item.options.map((option, optionIndex) => (
                    <button
                      type="button"
                      key={`${item.valKey}-option-${optionIndex}`}
                      onClick={() =>
                        patch((p) => ({
                          ...p,
                          asistencia: { ...p.asistencia, [item.descKey]: option },
                        }))
                      }
                      className="text-left text-[11px] leading-relaxed px-2.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <span className="font-bold text-red-700 mr-1">Opción {optionIndex + 1}:</span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* SECTION VI */}
        <section
          id="sec-6"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 scroll-mt-28"
        >
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Award className="w-4 h-4 text-red-700" />
            VI. Nota de Conducta
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nota obtenida
              </label>
              <input
                type="text"
                value={student.conducta.nota}
                onChange={(e) =>
                  patch((p) => ({ ...p, conducta: { ...p.conducta, nota: e.target.value } }))
                }
                placeholder="Ej: A / AD / 18"
                className="w-full px-3 py-2 text-sm font-bold text-center rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
              <div className="flex justify-center gap-1 mt-1.5">
                {(['AD', 'A', 'B', 'C'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() =>
                      patch((p) => ({ ...p, conducta: { ...p.conducta, nota: g } }))
                    }
                    className="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-100 hover:bg-red-100 hover:text-red-800 text-slate-600 cursor-pointer"
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:col-span-3">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">Descripción</label>
                <QuickTemplateButton
                  templates={QUICK_TEMPLATES.conductaDesc}
                  onPick={(txt) =>
                    patch((p) => ({ ...p, conducta: { ...p.conducta, descripcion: txt } }))
                  }
                />
              </div>
              <textarea
                rows={3}
                value={student.conducta.descripcion}
                onChange={(e) =>
                  patch((p) => ({
                    ...p,
                    conducta: { ...p.conducta, descripcion: e.target.value },
                  }))
                }
                placeholder="Describe el comportamiento del estudiante..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>
          </div>
        </section>

        {/* SECTION VII */}
        <section
          id="sec-7"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3.5 scroll-mt-28"
        >
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <ShieldAlert className="w-4 h-4 text-red-700" />
            VII. Barreras y Apoyos Educativos
          </h3>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Barrera educativa que enfrenta el estudiante
              </label>
              <QuickTemplateButton
                templates={QUICK_TEMPLATES.barrera}
                onPick={(txt) =>
                  patch((p) => ({
                    ...p,
                    barrerasYApoyos: { ...p.barrerasYApoyos, barrera: txt },
                  }))
                }
              />
            </div>
            <textarea
              rows={2}
              value={student.barrerasYApoyos.barrera}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  barrerasYApoyos: { ...p.barrerasYApoyos, barrera: e.target.value },
                }))
              }
              placeholder="Describir barrera educativa (o indicar si no se identifican)..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Apoyo educativo que requiere el estudiante
              </label>
              <QuickTemplateButton
                templates={QUICK_TEMPLATES.apoyo}
                onPick={(txt) =>
                  patch((p) => ({
                    ...p,
                    barrerasYApoyos: { ...p.barrerasYApoyos, apoyo: txt },
                  }))
                }
              />
            </div>
            <textarea
              rows={2}
              value={student.barrerasYApoyos.apoyo}
              onChange={(e) =>
                patch((p) => ({
                  ...p,
                  barrerasYApoyos: { ...p.barrerasYApoyos, apoyo: e.target.value },
                }))
              }
              placeholder="Describir los apoyos requeridos..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>
        </section>

        {/* SECTION VIII */}
        <section
          id="sec-8"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 scroll-mt-28"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-red-700" />
              VIII. Recomendaciones para el Nuevo Grado
            </h3>
            <QuickTemplateButton
              templates={QUICK_TEMPLATES.recomendaciones}
              onPick={(txt) => patch((p) => ({ ...p, recomendaciones: txt }))}
            />
          </div>

          <textarea
            rows={4}
            value={student.recomendaciones}
            onChange={(e) => patch((p) => ({ ...p, recomendaciones: e.target.value }))}
            placeholder="Escribe las recomendaciones pedagógicas y socioemocionales para el docente del próximo grado..."
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
          />
        </section>

        {/* Bottom Prev/Next Navigation */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={studentIndex <= 0}
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Alumno anterior
          </button>
          <button
            type="button"
            disabled={studentIndex >= totalStudents - 1}
            onClick={onNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-40 cursor-pointer"
          >
            Siguiente alumno
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
