import { currentVersion, migrate } from './migrations';

const PROGRESS_PREFIX = 'claude-prep:progress:';
const SETTINGS_KEY = 'claude-prep:settings';

const EXPORT_APP = 'claude-prep';

// Before multi-exam support. Read once for the migration, then kept as a backup.
const LEGACY_KEY = 'ccaf-progress';
const LEGACY_EXAM_ID = 'ccar-f';

// Used only for keys that could not be written (storage blocked or full).
const memory = new Map();

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function read(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return isObject(value) ? value : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
}

export function loadProgress(examId) {
  const key = PROGRESS_PREFIX + examId;
  const stored = read(key);
  const legacy = !stored && examId === LEGACY_EXAM_ID ? read(LEGACY_KEY) : null;
  if (!stored && !legacy) return { version: currentVersion(examId), items: {} };

  const record = {
    version: Number.isInteger(stored?.version) ? stored.version : 0,
    items: legacy ?? (isObject(stored.items) ? stored.items : {}),
  };
  const migrated = migrate(examId, record);
  if (legacy || migrated.version !== record.version) write(key, migrated);
  return migrated;
}

/** `change` gets the latest stored items, so another tab's progress is not overwritten. */
export function updateProgress(examId, change) {
  const { version, items } = loadProgress(examId);
  const next = { version, items: change(items) };
  write(PROGRESS_PREFIX + examId, next);
  return next;
}

/** Stores an empty record instead of removing the key, so the old data is not migrated again. */
export function resetProgress(examId) {
  return updateProgress(examId, () => ({}));
}

/** The given exams as JSON text. Exams without progress are left out. */
export function exportProgress(examIds) {
  const records = examIds
    .map((id) => [id, loadProgress(id)])
    .filter(([, { items }]) => Object.keys(items).length > 0);
  return JSON.stringify(
    { app: EXPORT_APP, exportedAt: new Date().toISOString(), exams: Object.fromEntries(records) },
    null,
    2
  );
}

/** Checks an export file. Returns its records by exam id, or throws. */
export function parseExport(text, examIds) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  if (data?.app !== EXPORT_APP || !isObject(data.exams)) {
    throw new Error('This is not a progress file of this app.');
  }
  const records = Object.entries(data.exams).filter(([id]) => examIds.includes(id));
  if (records.length === 0) throw new Error('The file has no progress for any exam.');
  const isValid = ([, r]) => Number.isInteger(r?.version) && r.version >= 0 && isObject(r.items);
  if (!records.every(isValid)) throw new Error('The progress file is damaged.');
  return Object.fromEntries(records);
}

/** Replaces the stored progress of the exams in `records`. Files from an older version are migrated. */
export function importRecords(records) {
  return Object.fromEntries(
    Object.entries(records).map(([examId, { version, items }]) => {
      const migrated = migrate(examId, { version, items });
      write(PROGRESS_PREFIX + examId, migrated);
      return [examId, migrated];
    })
  );
}

/** Calls `onChange(examId)` when another tab changes progress, `onChange(null)` when it clears everything. */
export function subscribeToOtherTabs(onChange) {
  const handler = ({ key }) => {
    if (key === null) onChange(null);
    else if (key.startsWith(PROGRESS_PREFIX)) onChange(key.slice(PROGRESS_PREFIX.length));
  };
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}

export function getSettings() {
  return read(SETTINGS_KEY) ?? {};
}

export function updateSettings(patch) {
  write(SETTINGS_KEY, { ...getSettings(), ...patch });
}
