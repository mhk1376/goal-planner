import React, { useState, useEffect, useCallback } from 'react';
import { TIMEFRAMES, TimeframeId, ViewMode, NavigationState, Goal, Project, Task } from './types';
import {
  loadData, saveData,
  addGoal, updateGoal, deleteGoal, toggleGoalComplete, getGoalsByTimeframe, getGoalProgress,
  addProject, updateProject, deleteProject, toggleProjectComplete, getProjectsByGoalId, getProjectProgress,
  addTask, updateTask, deleteTask, toggleTaskComplete, getTasksByProjectId, getTaskProgress
} from './storage';
import {
  GoalCard, GoalFormModal,
  ProjectCard, ProjectFormModal,
  TaskCard, TaskFormModal,
  Header, EmptyState, ProgressCircle, ProgressBar,
  ThemeToggle, ConfirmDialog
} from './components';

function App() {
  const [data, setData] = useState(() => loadData());
  const [nav, setNav] = useState<NavigationState>({
    view: 'goals',
    selectedGoalId: null,
    selectedProjectId: null,
    selectedTimeframe: null,
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [modals, setModals] = useState<{
    goalForm: { goal: Goal | null; timeframe: TimeframeId | null } | null;
    projectForm: { project: Project | null; goalId: string | null } | null;
    taskForm: { task: Task | null; projectId: string | null } | null;
    confirm: { message: string; onConfirm: () => void } | null;
  }>({
    goalForm: null,
    projectForm: null,
    taskForm: null,
    confirm: null,
  });

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Refresh data from storage (in case of multi-tab)
  const refreshData = useCallback(() => {
    setData(loadData());
  }, []);

  // Goal handlers
  const handleAddGoal = (timeframe: TimeframeId) => {
    setModals(prev => ({ ...prev, goalForm: { goal: null, timeframe } }));
  };

  const handleEditGoal = (goal: Goal) => {
    setModals(prev => ({ ...prev, goalForm: { goal, timeframe: goal.timeframe } }));
  };

  const handleDeleteGoal = (goal: Goal) => {
    setModals(prev => ({
      ...prev,
      confirm: {
        message: `آیا از حذف هدف "${goal.title}" مطمئن هستید؟ پروژه‌ها و وظایف مرتبط نیز حذف خواهند شد.`,
        onConfirm: () => {
          deleteGoal(goal.id);
          refreshData();
        }
      }
    }));
  };

  const handleToggleGoal = (goal: Goal) => {
    toggleGoalComplete(goal.id);
    refreshData();
  };

  const handleGoalFormSubmit = (goalData: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (modals.goalForm?.goal) {
      updateGoal(modals.goalForm.goal.id, goalData);
    } else if (modals.goalForm?.timeframe) {
      addGoal({ ...goalData, timeframe: modals.goalForm.timeframe });
    }
    setModals(prev => ({ ...prev, goalForm: null }));
    refreshData();
  };

  // Project handlers
  const handleAddProject = (goalId: string) => {
    setModals(prev => ({ ...prev, projectForm: { project: null, goalId } }));
  };

  const handleEditProject = (project: Project) => {
    setModals(prev => ({ ...prev, projectForm: { project, goalId: project.goalId } }));
  };

  const handleDeleteProject = (project: Project) => {
    setModals(prev => ({
      ...prev,
      confirm: {
        message: `آیا از حذف پروژه "${project.title}" مطمئن هستید؟ وظایف مرتبط نیز حذف خواهند شد.`,
        onConfirm: () => {
          deleteProject(project.id);
          refreshData();
        }
      }
    }));
  };

  const handleToggleProject = (project: Project) => {
    toggleProjectComplete(project.id);
    refreshData();
  };

  const handleProjectFormSubmit = (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (modals.projectForm?.project) {
      updateProject(modals.projectForm.project.id, projectData);
    } else if (modals.projectForm?.goalId) {
      addProject({ ...projectData, goalId: modals.projectForm.goalId });
    }
    setModals(prev => ({ ...prev, projectForm: null }));
    refreshData();
  };

  // Task handlers
  const handleAddTask = (projectId: string) => {
    setModals(prev => ({ ...prev, taskForm: { task: null, projectId } }));
  };

  const handleEditTask = (task: Task) => {
    setModals(prev => ({ ...prev, taskForm: { task, projectId: task.projectId } }));
  };

  const handleDeleteTask = (task: Task) => {
    setModals(prev => ({
      ...prev,
      confirm: {
        message: `آیا از حذف وظیفه "${task.title}" مطمئن هستید؟`,
        onConfirm: () => {
          deleteTask(task.id);
          refreshData();
        }
      }
    }));
  };

  const handleToggleTask = (task: Task) => {
    toggleTaskComplete(task.id);
    refreshData();
  };

  const handleTaskFormSubmit = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (modals.taskForm?.task) {
      updateTask(modals.taskForm.task.id, taskData);
    } else if (modals.taskForm?.projectId) {
      addTask({ ...taskData, projectId: modals.taskForm.projectId });
    }
    setModals(prev => ({ ...prev, taskForm: null }));
    refreshData();
  };

  // Navigation handlers
  const handleViewProjects = (goal: Goal) => {
    setNav(prev => ({
      ...prev,
      view: 'projects',
      selectedGoalId: goal.id,
      selectedTimeframe: goal.timeframe,
    }));
  };

  const handleViewTasks = (project: Project) => {
    setNav(prev => ({
      ...prev,
      view: 'tasks',
      selectedProjectId: project.id,
    }));
  };

  const handleBack = () => {
    if (nav.view === 'projects') {
      setNav(prev => ({
        ...prev,
        view: 'goals',
        selectedGoalId: null,
        selectedTimeframe: null,
      }));
    } else if (nav.view === 'tasks') {
      setNav(prev => ({
        ...prev,
        view: 'projects',
        selectedProjectId: null,
      }));
    }
  };

  // Current view data
  const goals = nav.selectedTimeframe ? getGoalsByTimeframe(nav.selectedTimeframe) : data.goals;
  const projects = nav.selectedGoalId ? getProjectsByGoalId(nav.selectedGoalId) : data.projects;
  const tasks = nav.selectedProjectId ? getTasksByProjectId(nav.selectedProjectId) : data.tasks;

  const currentTimeframe = nav.selectedTimeframe ? TIMEFRAMES[nav.selectedTimeframe] : null;
  const currentGoal = nav.selectedGoalId ? data.goals.find(g => g.id === nav.selectedGoalId) : null;
  const currentProject = nav.selectedProjectId ? data.projects.find(p => p.id === nav.selectedProjectId) : null;

  return (
    <div className="app" dir="rtl">
      <Header
        theme={theme}
        onThemeToggle={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
        onBack={handleBack}
        showBack={nav.view !== 'goals'}
      />

      <main className="container" style={{ flex: 1, paddingTop: 'var(--space-lg)', paddingBottom: 'var(--space-lg)' }}>
        {nav.view === 'goals' && (
          <GoalsView
            timeframes={Object.values(TIMEFRAMES)}
            goals={data.goals}
            getGoalsByTimeframe={getGoalsByTimeframe}
            getGoalProgress={getGoalProgress}
            onAddGoal={handleAddGoal}
            onEditGoal={handleEditGoal}
            onDeleteGoal={handleDeleteGoal}
            onToggleGoal={handleToggleGoal}
            onViewProjects={handleViewProjects}
          />
        )}

        {nav.view === 'projects' && currentGoal && (
          <ProjectsView
            goal={currentGoal}
            timeframe={currentTimeframe!}
            projects={projects}
            getProjectProgress={getProjectProgress}
            onAddProject={() => handleAddProject(currentGoal.id)}
            onEditProject={handleEditProject}
            onDeleteProject={handleDeleteProject}
            onToggleProject={handleToggleProject}
            onViewTasks={handleViewTasks}
          />
        )}

        {nav.view === 'tasks' && currentProject && currentGoal && (
          <TasksView
            project={currentProject}
            goal={currentGoal}
            tasks={tasks}
            getTaskProgress={getTaskProgress}
            onAddTask={() => handleAddTask(currentProject.id)}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
          />
        )}
      </main>

      <footer className="footer">
        برنامه‌ریز هدف © {new Date().getFullYear()}
      </footer>

      {/* Modals */}
      {modals.goalForm && (
        <GoalFormModal
          goal={modals.goalForm.goal}
          timeframe={modals.goalForm.timeframe!}
          onSubmit={handleGoalFormSubmit}
          onClose={() => setModals(prev => ({ ...prev, goalForm: null }))}
        />
      )}

      {modals.projectForm && (
        <ProjectFormModal
          project={modals.projectForm.project}
          goalId={modals.projectForm.goalId!}
          onSubmit={handleProjectFormSubmit}
          onClose={() => setModals(prev => ({ ...prev, projectForm: null }))}
        />
      )}

      {modals.taskForm && (
        <TaskFormModal
          task={modals.taskForm.task}
          projectId={modals.taskForm.projectId!}
          onSubmit={handleTaskFormSubmit}
          onClose={() => setModals(prev => ({ ...prev, taskForm: null }))}
        />
      )}

      {modals.confirm && (
        <ConfirmDialog
          message={modals.confirm.message}
          onConfirm={modals.confirm.onConfirm}
          onCancel={() => setModals(prev => ({ ...prev, confirm: null }))}
        />
      )}
    </div>
  );
}

// Goals View
function GoalsView({
  timeframes,
  goals: allGoals,
  getGoalsByTimeframe,
  getGoalProgress,
  onAddGoal,
  onEditGoal,
  onDeleteGoal,
  onToggleGoal,
  onViewProjects,
}: {
  timeframes: typeof TIMEFRAMES[keyof typeof TIMEFRAMES][];
  goals: Goal[];
  getGoalsByTimeframe: (tf: string) => Goal[];
  getGoalProgress: (tf: string) => { completed: number; total: number };
  onAddGoal: (tf: TimeframeId) => void;
  onEditGoal: (goal: Goal) => void;
  onDeleteGoal: (goal: Goal) => void;
  onToggleGoal: (goal: Goal) => void;
  onViewProjects: (goal: Goal) => void;
}) {
  return (
    <div className="page-view">
      <div className="page-header">
        <div>
          <h1 className="page-title">برنامه‌ریز هدف</h1>
          <p className="page-subtitle">اهداف کوتاه‌مدت، میان‌مدت و بلندمدت خود را مدیریت کنید</p>
        </div>
      </div>

      {timeframes.map(tf => {
        const timeframeGoals = getGoalsByTimeframe(tf.id);
        const progress = getGoalProgress(tf.id);

        return (
          <section key={tf.id} className="timeframe-section" style={{ '--tf-color': tf.color }}>
            <div className="timeframe-header">
              <div className="timeframe-info">
                <div className="timeframe-icon" style={{ backgroundColor: tf.color }}>
                  {tf.icon}
                </div>
                <div>
                  <h2 className="timeframe-title">{tf.title}</h2>
                  <p className="timeframe-desc">{tf.description}</p>
                </div>
              </div>
              <div className="timeframe-progress">
                <ProgressCircle
                  progress={progress.total > 0 ? progress.completed / progress.total : 0}
                  color={tf.color}
                  size={48}
                />
                <span className="timeframe-stats">{progress.completed} از {progress.total}</span>
                <button
                  className="btn btn-primary"
                  onClick={() => onAddGoal(tf.id as TimeframeId)}
                  style={{ marginRight: 'var(--space-sm)' }}
                >
                  + هدف جدید
                </button>
              </div>
            </div>

            {timeframeGoals.length === 0 ? (
              <EmptyState
                icon="📋"
                title="هیچ هدفی تعریف نشده"
                text={`برای ${tf.title} اولین هدف خود را اضافه کنید`}
              />
            ) : (
              <div className="item-list">
                {timeframeGoals.map(goal => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    timeframe={tf}
                    onClick={() => onViewProjects(goal)}
                    onEdit={() => onEditGoal(goal)}
                    onDelete={() => onDeleteGoal(goal)}
                    onToggle={() => onToggleGoal(goal)}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

// Projects View
function ProjectsView({
  goal,
  timeframe,
  projects,
  getProjectProgress,
  onAddProject,
  onEditProject,
  onDeleteProject,
  onToggleProject,
  onViewTasks,
}: {
  goal: Goal;
  timeframe: typeof TIMEFRAMES[keyof typeof TIMEFRAMES];
  projects: Project[];
  getProjectProgress: (goalId: string) => { completed: number; total: number };
  onAddProject: () => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (project: Project) => void;
  onToggleProject: (project: Project) => void;
  onViewTasks: (project: Project) => void;
}) {
  const progress = getProjectProgress(goal.id);

  return (
    <div className="page-view">
      <div className="page-header">
        <button className="btn btn-icon" onClick={() => window.history.back()}>
          ←
        </button>
        <div style={{ flex: 1, textAlign: 'right' }}>
          <h1 className="page-title">{goal.title}</h1>
          <p className="page-subtitle">{timeframe.title} • {progress.completed} از {progress.total} پروژه</p>
        </div>
        <button className="btn btn-primary" onClick={onAddProject}>
          + پروژه جدید
        </button>
      </div>

      <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
        <div className="card-body">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span>پیشرفت کلی</span>
            <span style={{ fontWeight: 700, color: timeframe.color }}>{progress.completed}/{progress.total}</span>
          </div>
          <ProgressBar
            progress={progress.total > 0 ? progress.completed / progress.total : 0}
            color={timeframe.color}
          />
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          icon="📁"
          title="هیچ پروژه‌ای تعریف نشده"
          text="یک پروژه جدید اضافه کنید تا به هدف خود نزدیک‌تر شوید"
        />
      ) : (
        <div className="item-list">
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              timeframe={timeframe}
              onClick={() => onViewTasks(project)}
              onEdit={() => onEditProject(project)}
              onDelete={() => onDeleteProject(project)}
              onToggle={() => onToggleProject(project)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Tasks View
function TasksView({
  project,
  goal,
  tasks,
  getTaskProgress,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleTask,
}: {
  project: Project;
  goal: Goal;
  tasks: Task[];
  getTaskProgress: (projectId: string) => { completed: number; total: number };
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
  onToggleTask: (task: Task) => void;
}) {
  const progress = getTaskProgress(project.id);

  return (
    <div className="page-view">
      <div className="page-header">
        <button className="btn btn-icon" onClick={() => window.history.back()}>
          ←
        </button>
        <div style={{ flex: 1, textAlign: 'right' }}>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-subtitle">{goal.title} • {progress.completed} از {progress.total} وظیفه</p>
        </div>
        <button className="btn btn-primary" onClick={onAddTask}>
          + وظیفه جدید
        </button>
      </div>

      <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
        <div className="card-body">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span>پیشرفت وظایف</span>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{progress.completed}/{progress.total}</span>
          </div>
          <ProgressBar
            progress={progress.total > 0 ? progress.completed / progress.total : 0}
            color="var(--primary)"
          />
        </div>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          icon="✅"
          title="هیچ وظیفه‌ای تعریف نشده"
          text="وظایف کوچک اضافه کنید تا پروژه خود را پیش ببرید"
        />
      ) : (
        <div className="item-list">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
              onDelete={() => onDeleteTask(task)}
              onToggle={() => onToggleTask(task)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;