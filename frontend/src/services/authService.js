import api from './api';

export const authService = {
  // ユーザー登録
  async register(email, password) {
    try {
      const response = await api.post('/auth/register', {
        email,
        password,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ログイン
  async login(email, password) {
    try {
      const formData = new FormData();
      formData.append('username', email);
      formData.append('password', password);

      const response = await api.post('/auth/login', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ログアウト
  logout() {
    localStorage.removeItem('token');
  },

  // 現在のユーザー情報を取得
  async getCurrentUser() {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ログイン状態チェック
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },
};
