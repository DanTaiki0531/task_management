import { format } from 'date-fns';

const GoalList = ({ goals, onEdit, onDelete }) => {
  if (goals.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">まだゴールがありません。</p>
        <p className="text-gray-400">新しいゴールを作成して始めましょう！</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {goals.map((goal) => (
          <li key={goal.id}>
            <div className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900 truncate">
                      {goal.title}
                    </h3>
                    {goal.is_completed && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        達成済み
                      </span>
                    )}
                  </div>
                  
                  {goal.description && (
                    <p className="mt-1 text-sm text-gray-600">{goal.description}</p>
                  )}
                  
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    {goal.target_date && (
                      <span>目標期限: {format(new Date(goal.target_date), 'yyyy/MM/dd')}</span>
                    )}
                    <span>作成日: {format(new Date(goal.created_at), 'yyyy/MM/dd')}</span>
                  </div>
                </div>

                <div className="ml-4 flex items-center space-x-2">
                  <button
                    onClick={() => onEdit(goal)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => onDelete(goal.id)}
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

export default GoalList;
