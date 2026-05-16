import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface User {
  id: string;
  username: string;
  email: string;
  bio: string | null;
  createdAt: string;
}

export interface Post {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; username: string; bio: string | null };
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authApi = {
  register: (data: { username: string; email: string; password: string }) =>
    api.post<AuthResponse>('/auth/register', data).then((r) => r.data),
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data).then((r) => r.data),
};

export const usersApi = {
  getById: (id: string) => api.get<User & { posts: Post[] }>(`/users/${id}`).then((r) => r.data),
};

export const postsApi = {
  getAll: () => api.get<Post[]>('/posts').then((r) => r.data),
  create: (content: string) => api.post<Post>('/posts', { content }).then((r) => r.data),
  remove: (id: string) => api.delete(`/posts/${id}`),
};

export default api;
