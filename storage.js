const STORAGE_KEY = "levelUpLife_local_v1";
export const defaultState = {
  gold: 0, xp: 0, level: 1,
  stats: { strength: 10, stamina: 10, vitality: 10, mind: 10 },
  goals: { trainingDays: 3 },
  workouts: [], sleep: [], steps: [], weights: []
};
export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return structuredClone(defaultState);
    return {
      ...structuredClone(defaultState), ...saved,
      stats: { ...defaultState.stats, ...(saved.stats || {}) },
      goals: { ...defaultState.goals, ...(saved.goals || {}) },
      workouts: Array.isArray(saved.workouts) ? saved.workouts : [],
      sleep: Array.isArray(saved.sleep) ? saved.sleep : [],
      steps: Array.isArray(saved.steps) ? saved.steps : [],
      weights: Array.isArray(saved.weights) ? saved.weights : []
    };
  } catch {
    return structuredClone(defaultState);
  }
}
export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
