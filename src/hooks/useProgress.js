import { useState, useCallback, useContext, useEffect, useMemo, createContext, createElement } from 'react';
import { exams } from '../data/exams';
import { ExamContext } from './useExam';
import {
  loadProgress,
  updateProgress,
  resetProgress,
  importRecords,
  subscribeToOtherTabs,
} from '../storage/progressStorage';

function loadAll() {
  return Object.fromEntries(exams.map(({ id }) => [id, loadProgress(id)]));
}

const ProgressContext = createContext(null);

/** Holds the progress of all exams. */
export function ProgressProvider({ children }) {
  const [records, setRecords] = useState(loadAll);

  useEffect(
    () =>
      subscribeToOtherTabs((examId) => {
        if (examId === null) setRecords(loadAll());
        else setRecords((prev) => ({ ...prev, [examId]: loadProgress(examId) }));
      }),
    []
  );

  const setRecord = useCallback((examId, record) => {
    setRecords((prev) => ({ ...prev, [examId]: record }));
  }, []);

  const replaceRecords = useCallback((newRecords) => {
    const imported = importRecords(newRecords);
    setRecords((prev) => ({ ...prev, ...imported }));
  }, []);

  const value = useMemo(
    () => ({ records, setRecord, replaceRecords }),
    [records, setRecord, replaceRecords]
  );

  return createElement(ProgressContext.Provider, { value }, children);
}

const EMPTY = {};

/** Progress of all exams: `records` by exam id, and `replaceRecords(records)` for the import. */
export function useAllProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}

/** Progress of one exam. Without an id: the exam of the current page. */
export function useProgress(id) {
  const currentExam = useContext(ExamContext);
  const { records, setRecord } = useAllProgress();
  const examId = id ?? currentExam?.id;
  if (!examId) {
    throw new Error('useProgress needs an exam id outside of an exam page');
  }
  const progress = records[examId]?.items ?? EMPTY;

  const getStatus = useCallback(
    (key, fallback) => (progress[key] !== undefined ? progress[key] : fallback),
    [progress]
  );

  /** For changes of several keys at once. `change` gets the latest stored items and returns the new ones. */
  const updateItems = useCallback(
    (change) => setRecord(examId, updateProgress(examId, change)),
    [examId, setRecord]
  );

  const setStatus = useCallback(
    (key, value) => updateItems((items) => ({ ...items, [key]: value })),
    [updateItems]
  );

  const toggleChecked = useCallback(
    (key) => updateItems((items) => ({ ...items, [key]: !items[key] })),
    [updateItems]
  );

  const resetAll = useCallback(() => {
    setRecord(examId, resetProgress(examId));
  }, [examId, setRecord]);

  return { progress, getStatus, setStatus, updateItems, toggleChecked, resetAll };
}
