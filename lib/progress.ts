export const TOTAL_MODULES = 10;
const KEY = "option-study:progress:v1";

export type ModuleProgress = {
  readTheory: boolean;
  usedSimulator: boolean;
  quizScore: number;
  completedAt: string | null;
};

export type Progress = {
  modules: Record<number, ModuleProgress>;
  preferences: {
    theme: "light" | "dark" | "system";
  };
};

const DEFAULT: Progress = {
  modules: {},
  preferences: { theme: "system" },
};

function defaultModule(): ModuleProgress {
  return { readTheory: false, usedSimulator: false, quizScore: 0, completedAt: null };
}

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadProgress(): Progress {
  if (!isBrowser()) return structuredClone(DEFAULT);
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT);
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      modules: parsed.modules ?? {},
      preferences: { theme: parsed.preferences?.theme ?? "system" },
    };
  } catch {
    return structuredClone(DEFAULT);
  }
}

export function saveProgress(patch: Partial<Progress>): void {
  if (!isBrowser()) return;
  const cur = loadProgress();
  const next: Progress = {
    modules: { ...cur.modules, ...(patch.modules ?? {}) },
    preferences: { ...cur.preferences, ...(patch.preferences ?? {}) },
  };
  localStorage.setItem(KEY, JSON.stringify(next));
}

function updateModule(id: number, fn: (m: ModuleProgress) => ModuleProgress) {
  const cur = loadProgress();
  const m = cur.modules[id] ?? defaultModule();
  const updated = fn(m);
  saveProgress({ modules: { [id]: updated } as Record<number, ModuleProgress> });
}

export function markRead(id: number) {
  updateModule(id, (m) => ({ ...m, readTheory: true, completedAt: maybeComplete({ ...m, readTheory: true }) }));
}

export function markSimulator(id: number) {
  updateModule(id, (m) => ({ ...m, usedSimulator: true, completedAt: maybeComplete({ ...m, usedSimulator: true }) }));
}

export function saveQuiz(id: number, score: number) {
  updateModule(id, (m) => {
    const next = { ...m, quizScore: Math.max(m.quizScore, score) };
    return { ...next, completedAt: maybeComplete(next) };
  });
}

function maybeComplete(m: ModuleProgress): string | null {
  if (m.readTheory && m.usedSimulator && m.quizScore >= 80) {
    return m.completedAt ?? new Date().toISOString();
  }
  return m.completedAt;
}

export function isModuleComplete(id: number): boolean {
  const m = loadProgress().modules[id];
  if (!m) return false;
  return m.readTheory && m.usedSimulator && m.quizScore >= 80;
}

export function completedCount(): number {
  let n = 0;
  for (let i = 1; i <= TOTAL_MODULES; i++) if (isModuleComplete(i)) n++;
  return n;
}

export function resetProgress(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(KEY);
}
