import axios from 'axios';
import { Department, DepartmentListResponse } from '../types/department';

const API_BASE_URL = 'http://localhost:8080/api';

export const getDepartments = async (
  keyword?: string,
  page: number = 0,
  size: number = 10,
  sort: string = 'id'
): Promise<DepartmentListResponse> => {
  const params = new URLSearchParams();
  if (keyword) params.append('keyword', keyword);
  params.append('page', page.toString());
  params.append('size', size.toString());
  params.append('sort', sort);

  const response = await axios.get(`${API_BASE_URL}/departments`, { params });
  return response.data;
};

export const getDepartmentById = async (id: number): Promise<Department> => {
  const response = await axios.get(`${API_BASE_URL}/departments/${id}`);
  return response.data;
};

export const createDepartment = async (department: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Promise<Department> => {
  const response = await axios.post(`${API_BASE_URL}/departments`, department);
  return response.data;
};

export const updateDepartment = async (id: number, department: Partial<Department>): Promise<Department> => {
  const response = await axios.put(`${API_BASE_URL}/departments/${id}`, department);
  return response.data;
};

export const deleteDepartment = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/departments/${id}`);
};