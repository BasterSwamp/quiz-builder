import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API Error Response:', error.response.data);
    } else if (error.request) {
      console.error('API Error Request:', error.request);
    } else {
      console.error('API Error:', error.message);
    }
    return Promise.reject(error);
  },
);

export enum QuestionType {
  BOOLEAN = 'BOOLEAN',
  INPUT = 'INPUT',
  CHECKBOX = 'CHECKBOX',
}

export interface Question {
  id?: string;
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: string;
}

export interface Quiz {
  id: string;
  title: string;
  questionCount?: number;
  questions?: Question[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateQuizData {
  title: string;
  questions: Question[];
}

export const quizApi = {
  create: async (data: CreateQuizData): Promise<Quiz> => {
    const response = await api.post<Quiz>('/quizzes', data);
    return response.data;
  },

  getAll: async (): Promise<Quiz[]> => {
    const response = await api.get<Quiz[]>('/quizzes');
    return response.data;
  },

  getById: async (id: string): Promise<Quiz> => {
    const response = await api.get<Quiz>(`/quizzes/${id}`);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/quizzes/${id}`);
  },
};
