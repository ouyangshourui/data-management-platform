import axios from 'axios';
import { Department, DepartmentListResponse } from '../types/department';

const API_BASE_URL = 'http://localhost:5800/api';

export const getDepartments = async (
  keyword?: string,
  page: number = 0,
  size: number = 10,
  sort: string = 'id'
): Promise<DepartmentListResponse> => {
  const params = {
    keyword,
    page: page.toString(),
    size: size.toString(),
    sort: `${sort},asc`
  };

  const response = await axios.get(`${API_BASE_URL}/departments`, { params });
  if (response.status !== 200) {
    throw new Error(`获取部门列表失败: ${response.statusText}`);
  }
  return response.data;
};

export const getDepartmentById = async (id: number): Promise<Department> => {
  const response = await axios.get(`${API_BASE_URL}/departments/${id}`);
  if (response.status !== 200) {
    throw new Error(`获取部门详情失败: ${response.statusText}`);
  }
  return response.data;
};

export const createDepartment = async (department: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Promise<Department> => {
  const response = await axios.post(`${API_BASE_URL}/departments`, department);
  if (response.status !== 201) {
    throw new Error(`创建部门失败: ${response.statusText}`);
  }
  return response.data;
};

export const updateDepartment = async (id: number, department: Partial<Department>): Promise<Department> => {
  const response = await axios.put(`${API_BASE_URL}/departments/${id}`, department);
  if (response.status !== 200) {
    throw new Error(`更新部门失败: ${response.statusText}`);
  }
  return response.data;
};

export const deleteDepartment = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/departments/${id}`);
};