// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import {
  loadProgress,
  saveProgress,
  markRead,
  markSimulator,
  saveQuiz,
  isModuleComplete,
  resetProgress,
  TOTAL_MODULES,
} from "./progress";

beforeEach(() => {
  localStorage.clear();
});

describe("progress", () => {
  it("loads default empty progress", () => {
    const p = loadProgress();
    expect(p.modules).toEqual({});
    expect(p.preferences.theme).toBe("system");
  });

  it("markRead persists across loads", () => {
    markRead(1);
    const p = loadProgress();
    expect(p.modules[1].readTheory).toBe(true);
  });

  it("isModuleComplete requires all three signals + 80 score", () => {
    expect(isModuleComplete(1)).toBe(false);
    markRead(1);
    markSimulator(1);
    saveQuiz(1, 70);
    expect(isModuleComplete(1)).toBe(false);
    saveQuiz(1, 90);
    expect(isModuleComplete(1)).toBe(true);
  });

  it("TOTAL_MODULES is 10", () => {
    expect(TOTAL_MODULES).toBe(10);
  });

  it("resetProgress clears modules", () => {
    markRead(1);
    resetProgress();
    expect(loadProgress().modules).toEqual({});
  });

  it("saveProgress merges and preserves theme", () => {
    saveProgress({ preferences: { theme: "dark" } });
    expect(loadProgress().preferences.theme).toBe("dark");
    markRead(1);
    expect(loadProgress().preferences.theme).toBe("dark");
  });
});
