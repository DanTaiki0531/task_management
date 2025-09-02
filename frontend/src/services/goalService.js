import api from './api';

export const goalService = {
  // ゴール一覧を取得
  async getGoals(skip = 0, limit = 100) {
    try {
      const response = await api.get(`/goals?skip=${skip}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // 特定のゴールを取得
  async getGoal(goalId) {
    try {
      const response = await api.get(`/goals/${goalId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // 新しいゴールを作成
  async createGoal(goalData) {
    try {
      const response = await api.post('/goals/', goalData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ゴールを更新
  async updateGoal(goalId, goalData) {
    try {
      const response = await api.put(`/goals/${goalId}`, goalData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ゴールを削除
  async deleteGoal(goalId) {
    try {
      await api.delete(`/goals/${goalId}`);
      return true;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
