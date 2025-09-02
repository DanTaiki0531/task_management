import { format } from 'date-fns';

const TaskList = ({ tasks, goals, onEdit, onDelete, onProgressUpdate }) => {
  const getGoalTitle = (goalId) => {
    const goal = goals.find(g => g.id === goalId);
    return goal ? goal.title : '';
  };

  const handleProgressChange = (taskId, newProgress) => {
    onProgressUpdate(taskId, newProgress / 100);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return '高';
      case 'medium':
        return '中';
      case 'low':
        return '低';
      default:
        return '中';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">まだタスクがありません。</p>
        <p className="text-gray-400">新しいタスクを作成して始めましょう！</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {tasks.map((task) => (
          <li key={task.id}>
            <div className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900 truncate">
                      {task.title}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {getPriorityText(task.priority)}
                      </span>
                      {task.is_completed && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          完了
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {task.description && (
                    <p className="mt-1 text-sm text-gray-600">{task.description}</p>
                  )}
                  
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    {task.start_time && (
                      <span>開始: {format(new Date(task.start_time), 'yyyy/MM/dd HH:mm')}</span>
                    )}
                    {task.end_time && (
                      <span>終了: {format(new Date(task.end_time), 'yyyy/MM/dd HH:mm')}</span>
                    )}
                    {task.goal_id && (
                      <span>ゴール: {getGoalTitle(task.goal_id)}</span>
                    )}
                  </div>

                  {/* 進捗バー */}
                  <div className="mt-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-gray-600">進捗:</span>
                      <div className="flex-1">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={Math.round(task.progress * 100)}
                          onChange={(e) => handleProgressChange(task.id, parseInt(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {Math.round(task.progress * 100)}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="ml-4 flex items-center space-x-2">
                  <button
                    onClick={() => onEdit(task)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                  >
                    削除
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
