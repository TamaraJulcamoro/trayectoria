import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  ListPlus,
  Plus,
  Search,
  SortAsc,
  Trash2,
  Users,
} from 'lucide-react';
import { LearningAreaKey, StudentRecord } from '../types';
import { calculateCompletion } from '../defaults';

interface StudentListSidebarProps {
  students: StudentRecord[];
  visibleAreas: LearningAreaKey[];
  selectedId: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onOpenBulkAdd: () => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, direction: 'up' | 'down') => void;
  onSortAlphabetical: () => void;
}

export const StudentListSidebar: React.FC<StudentListSidebarProps> = ({
  students,
  visibleAreas,
  selectedId,
  searchQuery,
  onSearchChange,
  onSelect,
  onAdd,
  onOpenBulkAdd,
  onDuplicate,
  onDelete,
  onMove,
  onSortAlphabetical,
}) => {
  const ordered = [...students].sort((a, b) => a.orderNumber - b.orderNumber);
  const filtered = ordered.filter((s) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      s.datosGenerales.nombresApellidos.toLowerCase().includes(q) ||
      s.datosGenerales.gradoCursado.toLowerCase().includes(q) ||
      String(s.orderNumber).includes(q)
    );
  });

  const avgPercent =
    students.length > 0
      ? Math.round(
          students.reduce(
            (sum, s) => sum + calculateCompletion(s, visibleAreas).percent,
            0
          ) / students.length
        )
      : 0;

  return (
    <aside className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-100 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-800">
            <Users className="w-4 h-4 text-red-700" />
            <h2 className="font-semibold text-sm">Alumnos ({students.length})</h2>
          </div>
          <span
            className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"
            title="Promedio de avance de todas las fichas"
          >
            {avgPercent}% listo
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onAdd}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-red-700 hover:bg-red-800 text-white transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Nuevo alumno
          </button>
          <button
            type="button"
            onClick={onOpenBulkAdd}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
            title="Pegar varios nombres desde Excel o SIAGIE"
          >
            <ListPlus className="w-3.5 h-3.5" />
            Pegar lista
          </button>
        </div>

        {/* Search + Sort */}
        <div className="flex gap-1.5">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar alumno..."
              className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>
          <button
            type="button"
            onClick={onSortAlphabetical}
            title="Ordenar alfabéticamente (A-Z)"
            className="px-2 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
          >
            <SortAsc className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filtered.length === 0 ? (
          <div className="text-center py-8 px-3 text-xs text-slate-500">
            {students.length === 0
              ? 'Aún no hay alumnos registrados. Agrega uno o pega tu lista.'
              : 'No se encontraron alumnos con ese filtro.'}
          </div>
        ) : (
          filtered.map((student) => {
            const isSelected = student.id === selectedId;
            const { percent } = calculateCompletion(student, visibleAreas);
            const fullIdx = ordered.findIndex((s) => s.id === student.id);
            const displayName = student.datosGenerales.nombresApellidos.trim() || 'Sin nombre';

            return (
              <div
                key={student.id}
                onClick={() => onSelect(student.id)}
                className={`group rounded-xl p-2.5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-red-50/70 border-red-200 shadow-xs'
                    : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                    }`}
                  >
                    {student.orderNumber}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs font-semibold truncate ${
                        isSelected ? 'text-red-950' : 'text-slate-800'
                      }`}
                    >
                      {displayName}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            percent === 100
                              ? 'bg-emerald-500'
                              : percent >= 50
                              ? 'bg-amber-500'
                              : 'bg-slate-400'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 tabular-nums shrink-0">
                        {percent}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick actions on hover or selected */}
                <div
                  className={`flex items-center justify-end gap-0.5 mt-1.5 pt-1.5 border-t border-slate-200/60 ${
                    isSelected ? 'flex' : 'hidden group-hover:flex'
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    disabled={fullIdx <= 0}
                    onClick={() => onMove(student.id, 'up')}
                    title="Subir en el orden"
                    className="p-1 rounded hover:bg-white text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    disabled={fullIdx >= ordered.length - 1}
                    onClick={() => onMove(student.id, 'down')}
                    title="Bajar en el orden"
                    className="p-1 rounded hover:bg-white text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicate(student.id)}
                    title="Duplicar alumno"
                    className="p-1 rounded hover:bg-white text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(student.id)}
                    title="Eliminar alumno"
                    className="p-1 rounded hover:bg-red-100 text-slate-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
