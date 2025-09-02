import api from './api';

export const taskService = {
  // タスク一覧を取得
  async getTasks(skip = 0, limit = 100) {
    try {
      const response = await api.get(`/tasks?skip=${skip}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // 特定のタスクを取得
  async getTask(taskId) {
    try {
      const response = await api.get(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // 新しいタスクを作成
  async createTask(taskData) {
    try {
      const response = await api.post('/tasks/', taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // タスクを更新
  async updateTask(taskId, taskData) {
    try {
      const response = await api.put(`/tasks/${taskId}`, taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // タスクを削除
  async deleteTask(taskId) {
    try {
      await api.delete(`/tasks/${taskId}`);
      return true;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // タスクの進捗を更新
  async updateTaskProgress(taskId, progress) {
    try {
      const response = await api.patch(`/tasks/${taskId}/progress?progress=${progress}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
