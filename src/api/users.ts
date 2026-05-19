import axios from 'axios';
import { UsersResponse, User } from '@/types/user';

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const getUsers = async (
  skip = 0, 
  limit = 30, 
  search = '',
  sortBy = '',
  order: 'asc' | 'desc' = 'asc'
): Promise<UsersResponse> => {
  const params: Record<string, any> = { skip, limit };
  
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order;
  }

  if (search) {
    params.q = search;
    const response = await apiClient.get<UsersResponse>(`/users/search`, { params });
    return response.data;
  }
  
  const response = await apiClient.get<UsersResponse>('/users', { params });
  return response.data;
};

export const getUserById = async (id: number): Promise<User> => {
  const response = await apiClient.get<User>(`/users/${id}`);
  return response.data;
};
