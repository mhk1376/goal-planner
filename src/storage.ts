import { AppData, Goal, Project, Task } from './types';

const STORAGE_KEY = 'goal-planner-data';

const defaultData: AppData = {
  goals: [],
  projects: [],
  tasks: [],
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function loadData(): AppData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Ensure all arrays exist
      return {
        goals: parsed.goals || [],
        projects: parsed.projects || [],
        tasks: parsed.tasks || [],
      };
    }
  } catch (e) {
    console.error('Failed to load data:', e);
  }
  return defaultData;
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data:', e);
  }
}

// Goal operations
export function addGoal(goal: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>): Goal {
  const data = loadData();
  const now = Date.now();
  const newGoal: Goal = {
    ...goal,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  data.goals.push(newGoal);
  saveData(data);
  return newGoal;
}

export function updateGoal(id: string, updates: Partial<Goal>): Goal | null {
  const data = loadData();
  const index = data.goals.findIndex(g => g.id === id);
  if (index === -1) return null;
  data.goals[index] = { ...data.goals[index], ...updates, updatedAt: Date.now() };
  saveData(data);
  return data.goals[index];
}

export function deleteGoal(id: string): void {
  const data = loadData();
  data.goals = data.goals.filter(g => g.id !== id);
  // Also delete related projects and tasks
  const projectIds = data.projects.filter(p => p.goalId === id).map(p => p.id);
  data.projects = data.projects.filter(p => p.goalId !== id);
  data.tasks = data.tasks.filter(t => !projectIds.includes(t.projectId));
  saveData(data);
}

export function toggleGoalComplete(id: string): Goal | null {
  const data = loadData();
  const goal = data.goals.find(g => g.id === id);
  if (!goal) return null;
  goal.isCompleted = !goal.isCompleted;
  goal.updatedAt = Date.now();
  saveData(data);
  return goal;
}

// Project operations
export function addProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
  const data = loadData();
  const now = Date.now();
  const newProject: Project = {
    ...project,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  data.projects.push(newProject);
  saveData(data);
  return newProject;
}

export function updateProject(id: string, updates: Partial<Project>): Project | null {
  const data = loadData();
  const index = data.projects.findIndex(p => p.id === id);
  if (index === -1) return null;
  data.projects[index] = { ...data.projects[index], ...updates, updatedAt: Date.now() };
  saveData(data);
  return data.projects[index];
}

export function deleteProject(id: string): void {
  const data = loadData();
  data.projects = data.projects.filter(p => p.id !== id);
  data.tasks = data.tasks.filter(t => t.projectId !== id);
  saveData(data);
}

export function toggleProjectComplete(id: string): Project | null {
  const data = loadData();
  const project = data.projects.find(p => p.id === id);
  if (!project) return null;
  project.isCompleted = !project.isCompleted;
  project.updatedAt = Date.now();
  saveData(data);
  return project;
}

// Task operations
export function addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
  const data = loadData();
  const now = Date.now();
  const newTask: Task = {
    ...task,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  data.tasks.push(newTask);
  saveData(data);
  return newTask;
}

export function updateTask(id: string, updates: Partial<Task>): Task | null {
  const data = loadData();
  const index = data.tasks.findIndex(t => t.id === id);
  if (index === -1) return null;
  data.tasks[index] = { ...data.tasks[index], ...updates, updatedAt: Date.now() };
  saveData(data);
  return data.tasks[index];
}

export function deleteTask(id: string): void {
  const data = loadData();
  data.tasks = data.tasks.filter(t => t.id !== id);
  saveData(data);
}

export function toggleTaskComplete(id: string): Task | null {
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) return null;
  task.isCompleted = !task.isCompleted;
  task.completedAt = task.isCompleted ? Date.now() : 0;
  task.updatedAt = Date.now();
  saveData(data);
  return task;
}

// Queries
export function getGoalsByTimeframe(timeframe: string): Goal[] {
  const data = loadData();
  return data.goals.filter(g => g.timeframe === timeframe).sort((a, b) => b.createdAt - a.createdAt);
}

export function getProjectsByGoalId(goalId: string): Project[] {
  const data = loadData();
  return data.projects.filter(p => p.goalId === goalId).sort((a, b) => b.createdAt - a.createdAt);
}

export function getTasksByProjectId(projectId: string): Task[] {
  const data = loadData();
  return data.tasks.filter(t => t.projectId === projectId).sort((a, b) => {
    // Sort by priority (high first), then due date, then creation date
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    if (a.priority !== b.priority) return priorityOrder[a.priority] - priorityOrder[b.priority];
    if (a.dueDate !== b.dueDate) return a.dueDate - b.dueDate;
    return b.createdAt - a.createdAt;
  });
}

export function getGoalProgress(timeframe: string): { completed: number; total: number } {
  const data = loadData();
  const goals = data.goals.filter(g => g.timeframe === timeframe);
  return {
    completed: goals.filter(g => g.isCompleted).length,
    total: goals.length,
  };
}

export function getProjectProgress(goalId: string): { completed: number; total: number } {
  const data = loadData();
  const projects = data.projects.filter(p => p.goalId === goalId);
  return {
    completed: projects.filter(p => p.isCompleted).length,
    total: projects.length,
  };
}

export function getTaskProgress(projectId: string): { completed: number; total: number } {
  const data = loadData();
  const tasks = data.tasks.filter(t => t.projectId === projectId);
  return {
    completed: tasks.filter(t => t.isCompleted).length,
    total: tasks.length,
  };
}