import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  FileText,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  Settings,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AppSettings, StudentRecord } from './types';
import {
  AREA_ACHIEVEMENT_OPTIONS,
  AREA_ACHIEVEMENT_TEMPLATES,
  createEmptyStudent,
  DEFAULT_VISIBLE_AREAS,
  LEARNING_AREAS,
} from './defaults';
import {
  exportBackupJson,
  loadSettings,
  loadStudents,
  parseBackupJson,
  saveSettings,
  saveStudents,
} from './storage';
import { StudentListSidebar } from './components/StudentListSidebar';
import { FichaEditorForm } from './components/FichaEditorForm';
import { FichaPdfDocument } from './components/FichaPdfDocument';
import { BatchPrintModal, BulkAddModal, SettingsModal } from './components/Modals';

type ViewMode = 'split' | 'edit' | 'preview';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [students, setStudents] = useState<StudentRecord[]>(() =>
    loadStudents(loadSettings())
  );
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const initial = loadStudents(loadSettings());
    return initial[0]?.id ?? null;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [zoom, setZoom] = useState(0.68);
  const [savedToast, setSavedToast] = useState(false);

  // Modals
  const [bulkAddOpen, setBulkAddOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [batchPrintOpen, setBatchPrintOpen] = useState(false);

  // Print queue (strictly what renders inside .print-only-container)
  const [printIds, setPrintIds] = useState<string[] | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  // Persist automatically
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveStudents(students);
    setSavedToast(true);
    const t = setTimeout(() => setSavedToast(false), 1200);
    return () => clearTimeout(t);
  }, [students]);

  // Adjust default view on narrow screens
  useEffect(() => {
    const checkWidth = () => {
      if (window.innerWidth < 1100) {
        setViewMode((prev) => (prev === 'split' ? 'edit' : prev));
        if (window.innerWidth < 768) {
          setSidebarOpen(false);
        }
      }
    };
    checkWidth();
  }, []);

  const orderedStudents = useMemo(
    () => [...students].sort((a, b) => a.orderNumber - b.orderNumber),
    [students]
  );

  const selectedIndex = orderedStudents.findIndex((s) => s.id === selectedId);
  const selectedStudent = selectedIndex >= 0 ? orderedStudents[selectedIndex] : null;

  const normalizeOrder = (list: StudentRecord[]): StudentRecord[] =>
    list.map((s, idx) => ({ ...s, orderNumber: idx + 1 }));

  const handleAddStudent = () => {
    const nextOrder = students.length + 1;
    const novo = createEmptyStudent(nextOrder, settings);
    setStudents((prev) => [...prev, novo]);
    setSelectedId(novo.id);
    if (viewMode === 'preview') setViewMode('edit');
  };

  const handleBulkAdd = (names: string[]) => {
    const startOrder = students.length + 1;
    const randomItem = (items: string[]) => items[Math.floor(Math.random() * items.length)];
    const fortalezas = [
      'Participa con entusiasmo en las actividades escolares y demuestra interés por aprender.',
      'Se relaciona con respeto, cumple los acuerdos y solicita ayuda cuando la necesita.',
      'Es responsable, curioso y persevera ante las tareas propuestas.',
      'Muestra disposición para trabajar en equipo y expresa sus ideas con claridad.',
    ];
    const debilidades = [
      'En ocasiones requiere acompañamiento adicional para organizar sus actividades.',
      'Necesita recordatorios frecuentes para mantener la atención en tareas prolongadas.',
      'Puede mejorar su autonomía al realizar algunas actividades.',
      'A veces requiere apoyo para completar instrucciones de varios pasos.',
    ];
    const relaciones = [
      'Mantiene una relación respetuosa y colaborativa con sus compañeros.',
      'Participa de manera amigable en juegos y actividades grupales.',
      'Se integra al aula con facilidad y comparte con sus compañeros.',
      'Se comunica cordialmente y coopera en las tareas colectivas.',
    ];
    const observaciones = [
      'La familia participa en las actividades y mantiene comunicación con el docente.',
      'La familia brinda seguimiento a las actividades y apoya el aprendizaje.',
      'Existe colaboración de la familia en el acompañamiento escolar.',
    ];
    const conductas = [
      'Cumple las normas de convivencia, respeta a sus compañeros y participa con responsabilidad.',
      'Mantiene una conducta respetuosa y demuestra disposición para colaborar.',
      'Se conduce con responsabilidad, escucha a los demás y acepta acuerdos del aula.',
    ];
    const barreras = [
      'Se distrae ocasionalmente durante actividades prolongadas.',
      'Requiere apoyo ocasional para seguir instrucciones de varios pasos.',
      'Necesita reforzar la organización de sus materiales y tiempos.',
    ];
    const apoyos = [
      'Se recomienda indicar las tareas por pasos y brindar seguimiento breve.',
      'Usar actividades dinámicas y recordatorios visuales para mantener la atención.',
      'Reforzar el trabajo autónomo con acompañamiento gradual y mensajes positivos.',
    ];
    const recomendaciones = [
      'Continuar fortaleciendo la autonomía, la participación y el trabajo colaborativo.',
      'Mantener el acompañamiento familiar y ofrecer actividades variadas que favorezcan el aprendizaje.',
      'Promover retos acordes a sus intereses y oportunidades de colaboración con sus compañeros.',
    ];
    const created = names.map((name, idx) => {
      const student = createEmptyStudent(startOrder + idx, settings, name);
      const activeAreas = settings.visibleAreas?.length
        ? settings.visibleAreas
        : DEFAULT_VISIBLE_AREAS;

      student.datosGenerales.edad = '6';
      student.datosGenerales.gradoCursado = 'Primer grado';
      student.datosGenerales.hermanosYLugar = '-';
      student.estudianteYFamilia.viveCon = ['madre', 'padre'];
      student.estudianteYFamilia.participaActividades = 'siempre';
      student.estudianteYFamilia.participaActividadesObs = randomItem(observaciones);
      student.estudianteYFamilia.comunicacionFluida = 'siempre';
      student.estudianteYFamilia.comunicacionFluidaObs = randomItem(observaciones);
      student.estudianteYFamilia.situacionFamiliarAfecta = 'no_afectado';
      student.estudianteYFamilia.situacionFamiliarAfectaObs = 'No ha sido afectado.';
      student.estudianteYFamilia.apoyoEspecifico = 'siempre';
      student.estudianteYFamilia.apoyoEspecificoObs = randomItem(observaciones);
      student.estudiante.fortalezas = randomItem(fortalezas);
      student.estudiante.debilidades = randomItem(debilidades);
      student.estudiante.relacionCompaneros = randomItem(relaciones);
      student.asistencia = {
        asisteRegularmente: 'siempre',
        asisteRegularmenteDesc: 'No presenta inasistencias.',
        llegaPuntualmente: 'siempre',
        llegaPuntualmenteDesc: 'No presenta tardanzas.',
        justificaFaltas: 'siempre',
        justificaFaltasDesc: 'No presenta tardanzas ni inasistencias que justificar.',
      };
      student.conducta.nota = 'A';
      student.conducta.descripcion = randomItem(conductas);
      student.barrerasYApoyos.barrera = randomItem(barreras);
      student.barrerasYApoyos.apoyo = randomItem(apoyos);
      student.recomendaciones = randomItem(recomendaciones);

      activeAreas.forEach((key) => {
        const area = LEARNING_AREAS.find((item) => item.key === key);
        if (!area) return;
        const description =
          key === 'personalSocial'
            ? AREA_ACHIEVEMENT_OPTIONS.personalSocial?.[0] || AREA_ACHIEVEMENT_TEMPLATES[key] || ''
            : key === 'cienciaTecnologia'
              ? AREA_ACHIEVEMENT_OPTIONS.cienciaTecnologia?.[1] || AREA_ACHIEVEMENT_TEMPLATES[key] || ''
              : AREA_ACHIEVEMENT_TEMPLATES[key] || '';
        student.aprendizaje[key] = {
          calificacion: 'A',
          descripcion: description,
        };
      });

      return student;
    });
    setStudents((prev) => [...prev, ...created]);
    if (created[0]) setSelectedId(created[0].id);
  };

  const handleUpdateStudent = (updated: StudentRecord) => {
    setStudents((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleDuplicateStudent = (id: string) => {
    const source = students.find((s) => s.id === id);
    if (!source) return;
    const clone: StudentRecord = {
      ...JSON.parse(JSON.stringify(source)),
      id: `stu_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      orderNumber: students.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      datosGenerales: {
        ...source.datosGenerales,
        nombresApellidos: `${source.datosGenerales.nombresApellidos} (copia)`,
      },
    };
    setStudents((prev) => [...prev, clone]);
    setSelectedId(clone.id);
  };

  const handleDeleteStudent = (id: string) => {
    const target = students.find((s) => s.id === id);
    const label = target?.datosGenerales.nombresApellidos.trim() || 'este alumno';
    if (!window.confirm(`¿Eliminar la ficha de "${label}"?`)) return;

    const remaining = normalizeOrder(
      orderedStudents.filter((s) => s.id !== id)
    );
    setStudents(remaining);
    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }
  };

  const handleMoveStudent = (id: string, direction: 'up' | 'down') => {
    const idx = orderedStudents.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= orderedStudents.length) return;

    const next = [...orderedStudents];
    const tmp = next[idx];
    next[idx] = next[swapIdx];
    next[swapIdx] = tmp;
    setStudents(normalizeOrder(next));
  };

  const handleSortAlphabetical = () => {
    const sorted = [...orderedStudents].sort((a, b) =>
      (a.datosGenerales.nombresApellidos || '').localeCompare(
        b.datosGenerales.nombresApellidos || '',
        'es'
      )
    );
    setStudents(normalizeOrder(sorted));
  };

  const handleApplyDefaultsToAll = (anio: string, grado: string) => {
    setStudents((prev) =>
      prev.map((s) => ({
        ...s,
        datosGenerales: {
          ...s.datosGenerales,
          anio: anio || s.datosGenerales.anio,
          gradoCursado: grado || s.datosGenerales.gradoCursado,
        },
        updatedAt: new Date().toISOString(),
      }))
    );
  };

  const handleCopyAreasToAll = (
    sourceAprendizaje: StudentRecord['aprendizaje'],
    onlyEmpty: boolean
  ) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === selectedId) return s;
        const nextApr = { ...s.aprendizaje };
        (Object.keys(sourceAprendizaje) as (keyof StudentRecord['aprendizaje'])[]).forEach(
          (key) => {
            const srcDesc = sourceAprendizaje[key]?.descripcion ?? '';
            if (!srcDesc.trim()) return;
            const currentEntry = nextApr[key] ?? { calificacion: '', descripcion: '' };
            if (!onlyEmpty || !currentEntry.descripcion.trim()) {
              nextApr[key] = { ...currentEntry, descripcion: srcDesc };
            }
          }
        );
        return {
          ...s,
          aprendizaje: nextApr,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const triggerPrint = (ids: string[]) => {
    if (ids.length === 0) return;
    setPrintIds(ids);
    setBatchPrintOpen(false);
    // Allow React to mount the print container before opening the browser print dialog
    setTimeout(() => {
      window.print();
    }, 180);
  };

  useEffect(() => {
    const onAfterPrint = () => setPrintIds(null);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const backup = parseBackupJson(text);
      const proceed = window.confirm(
        `Se importarán ${backup.students.length} alumnos desde el respaldo. Esto reemplazará la lista actual. ¿Continuar?`
      );
      if (proceed) {
        setSettings(backup.settings);
        const normalized = normalizeOrder(backup.students);
        setStudents(normalized);
        setSelectedId(normalized[0]?.id ?? null);
      }
    } catch (err) {
      window.alert(
        err instanceof Error ? err.message : 'No se pudo leer el archivo de respaldo.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const studentsToPrint = useMemo(() => {
    if (!printIds) return [];
    const byId = new Map(students.map((s) => [s.id, s]));
    return printIds.map((id) => byId.get(id)).filter((s): s is StudentRecord => !!s);
  }, [printIds, students]);

  return (
    <>
      {/* ==================== MAIN INTERACTIVE APP (HIDDEN WHEN PRINTING) ==================== */}
      <div className="no-print h-screen w-screen flex flex-col overflow-hidden bg-slate-100">
        {/* Top Navbar */}
        <header className="h-14 shrink-0 bg-white border-b border-slate-200 px-3 sm:px-4 flex items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
              title={sidebarOpen ? 'Ocultar lista' : 'Mostrar lista'}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <PanelLeftOpen className="w-4 h-4" />
              )}
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="leading-tight min-w-0">
                <div className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                  Ficha de Trayectoria — Anexo N° 3
                </div>
                <div className="text-[10px] text-slate-500 flex items-center gap-1.5 truncate">
                  <span>MINEDU · Norma Técnica 2027</span>
                  {savedToast && (
                    <span className="inline-flex items-center gap-0.5 text-emerald-600 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      Guardado
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Center view switcher */}
          <div className="hidden md:flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setViewMode('edit')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMode === 'edit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Editar
            </button>
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMode === 'split' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Dividida
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMode === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Vista PDF
            </button>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => exportBackupJson(settings, orderedStudents)}
              title="Descargar respaldo JSON"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Respaldo</span>
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              title="Restaurar respaldo JSON"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Abrir</span>
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              title="Configuración global"
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>

            {selectedStudent && (
              <button
                type="button"
                onClick={() => triggerPrint([selectedStudent.id])}
                title="Imprimir o guardar PDF solo del alumno actual"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-800 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Este alumno
              </button>
            )}

            <button
              type="button"
              disabled={students.length === 0}
              onClick={() => setBatchPrintOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-700 hover:bg-red-800 text-white disabled:opacity-40 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir todos</span>
            </button>
          </div>
        </header>

        {/* Mobile View Switcher */}
        <div className="md:hidden bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-between gap-2">
          <div className="flex flex-1 bg-slate-100 p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('edit')}
              className={`flex-1 py-1 text-xs font-semibold rounded-md ${
                viewMode !== 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Editar ficha
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`flex-1 py-1 text-xs font-semibold rounded-md ${
                viewMode === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Vista PDF
            </button>
          </div>
          {selectedStudent && (
            <button
              type="button"
              onClick={() => triggerPrint([selectedStudent.id])}
              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-red-50 text-red-800 border border-red-200"
            >
              PDF
            </button>
          )}
        </div>

        {/* Workspace */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Sidebar */}
          {sidebarOpen && (
            <div className="w-64 sm:w-72 shrink-0 h-full overflow-hidden">
              <StudentListSidebar
                students={orderedStudents}
                visibleAreas={settings.visibleAreas}
                selectedId={selectedId}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSelect={(id) => {
                  setSelectedId(id);
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                onAdd={handleAddStudent}
                onOpenBulkAdd={() => setBulkAddOpen(true)}
                onDuplicate={handleDuplicateStudent}
                onDelete={handleDeleteStudent}
                onMove={handleMoveStudent}
                onSortAlphabetical={handleSortAlphabetical}
              />
            </div>
          )}

          {/* Main panes */}
          <main className="flex-1 flex min-w-0 h-full overflow-hidden">
            {!selectedStudent ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center mb-3">
                  <FileText className="w-7 h-7" />
                </div>
                <h2 className="text-base font-bold text-slate-900">
                  No hay ningún alumno seleccionado
                </h2>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                  Crea un nuevo alumno o pega tu lista completa de Excel/SIAGIE para comenzar a
                  llenar el Anexo N° 3.
                </p>
                <div className="flex gap-2 mt-4">
                  <button
                    type="button"
                    onClick={handleAddStudent}
                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-red-700 hover:bg-red-800 text-white cursor-pointer"
                  >
                    + Nuevo alumno
                  </button>
                  <button
                    type="button"
                    onClick={() => setBulkAddOpen(true)}
                    className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
                  >
                    Pegar lista
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Editor Pane */}
                {(viewMode === 'edit' || viewMode === 'split') && (
                  <div
                    className={`h-full min-w-0 overflow-hidden ${
                      viewMode === 'split'
                        ? 'w-1/2 border-r border-slate-200'
                        : 'flex-1 max-w-4xl mx-auto w-full'
                    }`}
                  >
                    <FichaEditorForm
                      student={selectedStudent}
                      studentIndex={selectedIndex}
                      totalStudents={orderedStudents.length}
                      visibleAreas={settings.visibleAreas}
                      onChange={handleUpdateStudent}
                      onCopyAreasToAll={handleCopyAreasToAll}
                      onPrev={() => {
                        if (selectedIndex > 0) {
                          setSelectedId(orderedStudents[selectedIndex - 1].id);
                        }
                      }}
                      onNext={() => {
                        if (selectedIndex < orderedStudents.length - 1) {
                          setSelectedId(orderedStudents[selectedIndex + 1].id);
                        }
                      }}
                    />
                  </div>
                )}

                {/* Live Official PDF Preview Pane */}
                {(viewMode === 'preview' || viewMode === 'split') && (
                  <div
                    className={`h-full min-w-0 flex flex-col bg-slate-200/80 ${
                      viewMode === 'split' ? 'w-1/2' : 'flex-1'
                    }`}
                  >
                    {/* Preview Toolbar */}
                    <div className="h-10 shrink-0 bg-slate-100 border-b border-slate-200 px-3 flex items-center justify-between text-xs text-slate-600">
                      <span className="font-semibold text-slate-700 truncate">
                        Vista previa oficial A4 (2 páginas)
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.max(0.45, Number((z - 0.1).toFixed(2))))}
                          className="p-1 rounded hover:bg-slate-200 cursor-pointer"
                          title="Alejar"
                        >
                          <ZoomOut className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center tabular-nums font-medium">
                          {Math.round(zoom * 100)}%
                        </span>
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.min(1.1, Number((z + 0.1).toFixed(2))))}
                          className="p-1 rounded hover:bg-slate-200 cursor-pointer"
                          title="Acercar"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Scrollable Sheet Container */}
                    <div className="flex-1 overflow-auto p-6">
                      <div className="mx-auto flex flex-col items-center">
                        <FichaPdfDocument
                          student={selectedStudent}
                          settings={settings}
                          previewScale={zoom}
                          withShadow
                        />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* ==================== PRINT-ONLY CONTAINER (EXACT A4 PAGES) ==================== */}
      <div className="print-only-container">
        {(studentsToPrint.length > 0
          ? studentsToPrint
          : selectedStudent
          ? [selectedStudent]
          : []
        ).map((stu) => (
          <FichaPdfDocument key={stu.id} student={stu} settings={settings} />
        ))}
      </div>

      {/* Modals */}
      <BulkAddModal
        open={bulkAddOpen}
        onClose={() => setBulkAddOpen(false)}
        onAddNames={handleBulkAdd}
      />

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onSave={setSettings}
        onApplyDefaultsToAll={handleApplyDefaultsToAll}
      />

      <BatchPrintModal
        open={batchPrintOpen}
        students={orderedStudents}
        visibleAreas={settings.visibleAreas}
        onClose={() => setBatchPrintOpen(false)}
        onPrintSelected={triggerPrint}
      />
    </>
  );
}
