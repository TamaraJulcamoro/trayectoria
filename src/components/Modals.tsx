import React, { useRef, useState } from 'react';
import {
  CheckSquare,
  FileUp,
  Info,
  ListPlus,
  Printer,
  Settings,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import {
  AppSettings,
  DensityMode,
  LearningAreaKey,
  MarkStyle,
  PageNumberingMode,
  StudentRecord,
} from '../types';
import { LEARNING_AREAS, calculateCompletion } from '../defaults';
import { parseBulkStudentLines } from '../storage';

/* ==================== BULK ADD MODAL ==================== */
interface BulkAddModalProps {
  open: boolean;
  onClose: () => void;
  onAddNames: (names: string[]) => void;
}

export const BulkAddModal: React.FC<BulkAddModalProps> = ({ open, onClose, onAddNames }) => {
  const [rawText, setRawText] = useState('');
  if (!open) return null;

  const parsed = parseBulkStudentLines(rawText);

  const handleSubmit = () => {
    if (parsed.length === 0) return;
    onAddNames(parsed);
    setRawText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
            <ListPlus className="w-4 h-4 text-red-700" />
            Pegar lista de alumnos
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          <p className="text-xs text-slate-600 leading-relaxed">
            Copia y pega los nombres desde tu lista de Excel o SIAGIE (un alumno por línea). Los
            números de orden iniciales se limpian automáticamente. Los nuevos alumnos se crean con
            6 años, grado «Primer grado», madre y padre, hermanos/lugar «-», calificación A en las
            áreas visibles y asistencia/puntualidad sin inasistencias ni tardanzas. El resto de
            campos se completa con textos variados listos para revisión e impresión.
          </p>
          <textarea
            rows={8}
            autoFocus
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder={`Ejemplo:\n1. ALVAREZ SOTO, Camila\n2. BENITES CRUZ, Diego\n3. CASTRO RÍOS, Valentina`}
            className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
          />
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Alumnos detectados: <strong className="text-slate-900">{parsed.length}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3.5 bg-slate-50 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={parsed.length === 0}
            onClick={handleSubmit}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-red-700 hover:bg-red-800 text-white disabled:opacity-40 cursor-pointer"
          >
            Agregar {parsed.length > 0 ? `${parsed.length} alumnos` : ''}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ==================== SETTINGS MODAL ==================== */
interface SettingsModalProps {
  open: boolean;
  settings: AppSettings;
  onClose: () => void;
  onSave: (next: AppSettings) => void;
  onApplyDefaultsToAll: (anio: string, grado: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  settings,
  onClose,
  onSave,
  onApplyDefaultsToAll,
}) => {
  const [draft, setDraft] = useState<AppSettings>(settings);
  const [appliedMsg, setAppliedMsg] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) {
      setDraft(settings);
      setAppliedMsg(false);
    }
  }, [open, settings]);

  if (!open) return null;

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((d) => ({ ...d, customLogoDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
            <Settings className="w-4 h-4 text-red-700" />
            Configuración del Aula y Formato PDF
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Año por defecto en la ficha
              </label>
              <input
                type="text"
                value={draft.anioDefecto}
                onChange={(e) => setDraft({ ...draft, anioDefecto: e.target.value })}
                placeholder="2026"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Grado cursado por defecto
              </label>
              <input
                type="text"
                value={draft.gradoDefecto}
                onChange={(e) => setDraft({ ...draft, gradoDefecto: e.target.value })}
                placeholder="Ej: 4° grado de Primaria"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] text-slate-600">
              ¿Quieres actualizar el Año y Grado en todos los alumnos ya creados?
            </span>
            <button
              type="button"
              onClick={() => {
                onApplyDefaultsToAll(draft.anioDefecto, draft.gradoDefecto);
                setAppliedMsg(true);
              }}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
            >
              {appliedMsg ? '¡Aplicado a todos!' : 'Aplicar a todos'}
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nombre de la Institución Educativa (pie sutil, opcional)
            </label>
            <input
              type="text"
              value={draft.institucionEducativa}
              onChange={(e) => setDraft({ ...draft, institucionEducativa: e.target.value })}
              placeholder="Ej: I.E. N° 12345 - José Carlos Mariátegui"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Estilo de marca
              </label>
              <select
                value={draft.markStyle}
                onChange={(e) => setDraft({ ...draft, markStyle: e.target.value as MarkStyle })}
                className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              >
                <option value="x">X en negrita (oficial)</option>
                <option value="highlight_x">Sombreado + X</option>
                <option value="check">Check (✓)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Densidad del PDF
              </label>
              <select
                value={draft.densityMode}
                onChange={(e) => setDraft({ ...draft, densityMode: e.target.value as DensityMode })}
                className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              >
                <option value="auto">Automática (recomendado)</option>
                <option value="compact">Compacta (textos largos)</option>
                <option value="normal">Normal (espaciosa)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Numeración
              </label>
              <select
                value={draft.pageNumbering}
                onChange={(e) =>
                  setDraft({ ...draft, pageNumbering: e.target.value as PageNumberingMode })
                }
                className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              >
                <option value="ficha">Página 1 de 2</option>
                <option value="norma">Página 29 de 33</option>
              </select>
            </div>
          </div>

          {/* Visible learning areas */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div>
              <div className="text-xs font-semibold text-slate-800">
                Áreas visibles en la sección IV (Aprendizaje)
              </div>
              <div className="text-[11px] text-slate-500">
                Activa o desactiva áreas según tu nivel o grado (ej: Educación Religiosa o Inglés).
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {LEARNING_AREAS.map(({ key, label }) => {
                const active = draft.visibleAreas.includes(key);
                const toggle = () => {
                  const next = active
                    ? draft.visibleAreas.filter((k) => k !== key)
                    : [...draft.visibleAreas, key];
                  if (next.length === 0) return;
                  setDraft({ ...draft, visibleAreas: next });
                };
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={toggle}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Texto encabezado Norma Técnica
              </label>
              <textarea
                rows={2}
                value={draft.normaDescripcion}
                onChange={(e) => setDraft({ ...draft, normaDescripcion: e.target.value })}
                className="w-full px-3 py-2 text-[11px] rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Código</label>
              <input
                type="text"
                value={draft.codigo}
                onChange={(e) => setDraft({ ...draft, codigo: e.target.value })}
                placeholder="-"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
              />
            </div>
          </div>

          {/* Custom Logo */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-800">
                  Logo oficial MINEDU (opcional)
                </div>
                <div className="text-[11px] text-slate-500">
                  Ya viene un encabezado vectorizado. Si deseas usar la imagen PNG exacta del
                  ministerio, súbela aquí.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
              >
                <FileUp className="w-3.5 h-3.5" />
                {draft.customLogoDataUrl ? 'Cambiar imagen' : 'Subir imagen'}
              </button>
              {draft.customLogoDataUrl && (
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, customLogoDataUrl: null })}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Usar logo por defecto
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3.5 bg-slate-50 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(draft);
              onClose();
            }}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-red-700 hover:bg-red-800 text-white cursor-pointer"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
};

/* ==================== BATCH PRINT MODAL ==================== */
interface BatchPrintModalProps {
  open: boolean;
  students: StudentRecord[];
  visibleAreas: LearningAreaKey[];
  onClose: () => void;
  onPrintSelected: (idsInOrder: string[]) => void;
}

export const BatchPrintModal: React.FC<BatchPrintModalProps> = ({
  open,
  students,
  visibleAreas,
  onClose,
  onPrintSelected,
}) => {
  const [sortMode, setSortMode] = useState<'order' | 'alpha'>('order');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (open) {
      const map: Record<string, boolean> = {};
      students.forEach((s) => {
        map[s.id] = true;
      });
      setSelectedIds(map);
    }
  }, [open, students]);

  if (!open) return null;

  const sorted = [...students].sort((a, b) => {
    if (sortMode === 'alpha') {
      return (a.datosGenerales.nombresApellidos || '').localeCompare(
        b.datosGenerales.nombresApellidos || '',
        'es'
      );
    }
    return a.orderNumber - b.orderNumber;
  });

  const chosenIds = sorted.filter((s) => selectedIds[s.id]).map((s) => s.id);
  const allSelected = chosenIds.length === sorted.length && sorted.length > 0;

  const toggleAll = () => {
    const next: Record<string, boolean> = {};
    sorted.forEach((s) => {
      next[s.id] = !allSelected;
    });
    setSelectedIds(next);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
            <Printer className="w-4 h-4 text-red-700" />
            Imprimir / Guardar PDF en Orden
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3 flex-1 overflow-hidden flex flex-col">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              {allSelected ? (
                <CheckSquare className="w-4 h-4 text-red-700" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              {allSelected ? 'Desmarcar todos' : 'Marcar todos'}
            </button>

            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setSortMode('order')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                  sortMode === 'order' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Por N° de orden
              </button>
              <button
                type="button"
                onClick={() => setSortMode('alpha')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                  sortMode === 'alpha' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Alfabético (A–Z)
              </button>
            </div>
          </div>

          {/* Student checklist */}
          <div className="flex-1 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100">
            {sorted.map((s, idx) => {
              const checked = !!selectedIds[s.id];
              const { percent } = calculateCompletion(s, visibleAreas);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() =>
                    setSelectedIds((prev) => ({ ...prev, [s.id]: !prev[s.id] }))
                  }
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 hover:bg-slate-50 text-left transition-colors cursor-pointer"
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-red-700 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-300 shrink-0" />
                  )}
                  <span className="text-[11px] font-bold text-slate-500 w-6 tabular-nums">
                    {idx + 1}.
                  </span>
                  <span className="flex-1 text-xs font-medium text-slate-800 truncate">
                    {s.datosGenerales.nombresApellidos.trim() || 'Sin nombre'}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      percent === 100
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {percent}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tip */}
          <div className="flex items-start gap-2 p-3 rounded-xl bg-blue-50 border border-blue-100 text-[11px] text-blue-900 leading-relaxed">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong>Consejo de impresión:</strong> Cada alumno ocupa exactamente{' '}
              <strong>2 páginas A4</strong>. En la ventana de impresión selecciona tamaño{' '}
              <strong>A4</strong>, márgenes <strong>Ninguno</strong> y activa{' '}
              <strong>Gráficos de fondo</strong>. Si imprimes a <strong>doble cara</strong>, cada
              alumno quedará en exactamente 1 hoja (adelante y atrás). Para guardar en PDF, elige{' '}
              <strong>“Guardar como PDF”</strong> en Destino.
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-5 py-3.5 bg-slate-50 border-t border-slate-100">
          <span className="text-xs text-slate-600">
            Total: <strong className="text-slate-900">{chosenIds.length}</strong> alumnos ·{' '}
            <strong className="text-slate-900">{chosenIds.length * 2}</strong> páginas A4
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={chosenIds.length === 0}
              onClick={() => onPrintSelected(chosenIds)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-red-700 hover:bg-red-800 text-white disabled:opacity-40 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir / PDF ({chosenIds.length * 2} págs.)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
