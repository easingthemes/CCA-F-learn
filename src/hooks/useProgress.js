import { useState, useCallback, useContext, useEffect, useMemo, createContext, createElement } from 'react';
import { exams, DEFAULT_EXAM_ID } from '../data/exams';
import {
  loadProgress,
  updateProgress,
  resetProgress,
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

  const value = useMemo(() => ({ records, setRecord }), [records, setRecord]);

  return createElement(ProgressContext.Provider, { value }, children);
}

const EMPTY = {};

/** Progress of one exam. Without an id: the current exam (always CCAR-F for now). */
export function useProgress(examId = DEFAULT_EXAM_ID) {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  const { records, setRecord } = ctx;
  const progress = records[examId]?.items ?? EMPTY;

  const getStatus = useCallback(
    (key, fallback) => (progress[key] !== undefined ? progress[key] : fallback),
    [progress]
  );

  const setStatus = useCallback(
    (key, value) => {
      setRecord(examId, updateProgress(examId, (items) => ({ ...items, [key]: value })));
    },
    [examId, setRecord]
  );

  const toggleChecked = useCallback(
    (key) => {
      setRecord(examId, updateProgress(examId, (items) => ({ ...items, [key]: !items[key] })));
    },
    [examId, setRecord]
  );

  const resetAll = useCallback(() => {
    setRecord(examId, resetProgress(examId));
  }, [examId, setRecord]);

  return { progress, getStatus, setStatus, toggleChecked, resetAll };
}
