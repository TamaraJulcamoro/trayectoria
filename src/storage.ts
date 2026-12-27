import { AppSettings, BackupPayload, StudentRecord } from './types';
import {
  DEFAULT_SETTINGS,
  createEmptyAprendizaje,
  createSampleStudent,
} from './defaults';

const STORAGE_KEY_STUDENTS = 'minedu_anexo3_students_v1';
const STORAGE_KEY_SETTINGS = 'minedu_anexo3_settings_v1';

function normalizeStudent(raw: StudentRecord, fallbackOrder: number): StudentRecord {
  return {
    ...raw,
    orderNumber: typeof raw.orderNumber === 'number' ? raw.orderNumber : fallbackOrder,
    aprendizaje: {
      ...createEmptyAprendizaje(),
      ...(raw.aprendizaje ?? {}),
    },
  };
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      visibleAreas:
        Array.isArray(parsed.visibleAreas) && parsed.visibleAreas.length > 0
          ? parsed.visibleAreas
          : DEFAULT_SETTINGS.visibleAreas,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore quota errors silently; user gets feedback via export if needed
  }
}

export function loadStudents(settings: AppSettings): StudentRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STUDENTS);
    if (!raw) {
      return [createSampleStudent(settings)];
    }
    const parsed = JSON.parse(raw) as StudentRecord[];
    if (!Array.isArray(parsed)) return [createSampleStudent(settings)];
    return parsed.map((s, idx) => normalizeStudent(s, idx + 1));
  } catch {
    return [createSampleStudent(settings)];
  }
}

export function saveStudents(students: StudentRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(students));
  } catch {
    // Ignore quota errors silently
  }
}

export function exportBackupJson(settings: AppSettings, students: StudentRecord[]): void {
  const payload: BackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    settings,
    students,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const dateTag = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fichas-trayectoria-minedu-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function parseBackupJson(text: string): BackupPayload {
  const data = JSON.parse(text) as Partial<BackupPayload>;
  if (!data || !Array.isArray(data.students)) {
    throw new Error('El archivo no tiene un formato de respaldo válido.');
  }
  return {
    version: data.version ?? 1,
    exportedAt: data.exportedAt ?? new Date().toISOString(),
    settings: {
      ...DEFAULT_SETTINGS,
      ...(data.settings ?? {}),
      visibleAreas:
        Array.isArray(data.settings?.visibleAreas) && data.settings.visibleAreas.length > 0
          ? data.settings.visibleAreas
          : DEFAULT_SETTINGS.visibleAreas,
    },
    students: data.students.map((s, idx) => normalizeStudent(s, idx + 1)),
  };
}

export function parseBulkStudentLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*\d+[\.\)\-\t]+\s*/, '').trim())
    .filter((line) => line.length > 0);
}
