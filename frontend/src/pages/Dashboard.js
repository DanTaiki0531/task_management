import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GoalForm from '../components/GoalForm';
import GoalList from '../components/GoalList';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { authService } from '../services/authService';
import { goalService } from '../services/goalService';
import { taskService } from '../services/taskService';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [goals, setGoals] = useState([]);
  const [activeTab, setActiveTab] = useState('tasks');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editingGoal, setEditingGoal] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [userResponse, tasksResponse, goalsResponse] = await Promise.all([
        authService.getCurrentUser(),
        taskService.getTasks(),
        goalService.getGoals(),
      ]);
      
      setUser(userResponse);
      setTasks(tasksResponse);
      setGoals(goalsResponse);
    } catch (error) {
      console.error('データの読み込みに失敗しました:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleTaskSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask.id, taskData);
      } else {
        await taskService.createTask(taskData);
      }
      await loadData();
      setShowTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error('タスクの保存に失敗しました:', error);
    }
  };

  const handleGoalSubmit = async (goalData) => {
    try {
      if (editingGoal) {
        await goalService.updateGoal(editingGoal.id, goalData);
      } else {
        await goalService.createGoal(goalData);
      }
      await loadData();
      setShowGoalForm(false);
      setEditingGoal(null);
    } catch (error) {
      console.error('ゴールの保存に失敗しました:', error);
    }
  };

  const handleTaskDelete = async (taskId) => {
    try {
      await taskService.deleteTask(taskId);
      await loadData();
    } catch (error) {
      console.error('タスクの削除に失敗しました:', error);
    }
  };

  const handleGoalDelete = async (goalId) => {
    try {
      await goalService.deleteGoal(goalId);
      await loadData();
    } catch (error) {
      console.error('ゴールの削除に失敗しました:', error);
    }
  };

  const handleTaskProgressUpdate = async (taskId, progress) => {
    try {
      await taskService.updateTaskProgress(taskId, progress);
      await loadData();
    } catch (error) {
      console.error('進捗の更新に失敗しました:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Focus Flow</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">ようこそ、{user?.email}さん</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                ログアウト
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* タブナビゲーション */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('tasks')}
              className={`${
                activeTab === 'tasks'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm`}
            >
              タスク管理
            </button>
            <button
              onClick={() => setActiveTab('goals')}
              className={`${
                activeTab === 'goals'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm`}
            >
              ゴール管理
            </button>
          </nav>
        </div>

        {/* タスク管理タブ */}
        {activeTab === 'tasks' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">タスク一覧</h2>
              <button
                onClick={() => setShowTaskForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                新しいタスクを作成
              </button>
            </div>
            
            <TaskList
              tasks={tasks}
              goals={goals}
              onEdit={(task) => {
                setEditingTask(task);
                setShowTaskForm(true);
              }}
              onDelete={handleTaskDelete}
              onProgressUpdate={handleTaskProgressUpdate}
            />
          </div>
        )}

        {/* ゴール管理タブ */}
        {activeTab === 'goals' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">ゴール一覧</h2>
              <button
                onClick={() => setShowGoalForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                新しいゴールを作成
              </button>
            </div>
            
            <GoalList
              goals={goals}
              onEdit={(goal) => {
                setEditingGoal(goal);
                setShowGoalForm(true);
              }}
              onDelete={handleGoalDelete}
            />
          </div>
        )}

        {/* タスクフォームモーダル */}
        {showTaskForm && (
          <TaskForm
            task={editingTask}
            goals={goals}
            onSubmit={handleTaskSubmit}
            onCancel={() => {
              setShowTaskForm(false);
              setEditingTask(null);
            }}
          />
        )}

        {/* ゴールフォームモーダル */}
        {showGoalForm && (
          <GoalForm
            goal={editingGoal}
            onSubmit={handleGoalSubmit}
            onCancel={() => {
              setShowGoalForm(false);
              setEditingGoal(null);
            }}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
