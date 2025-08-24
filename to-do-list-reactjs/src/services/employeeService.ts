// src/services/employeeService.ts
import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

export type Employee = {
  id?: number;
  fullName: string;
  email: string;
  dateOfBirth?: string | null;
  gender?: "MALE" | "FEMALE";
  phoneNumber?: string;
  active?: boolean | null;
  createAt?: string;
  updateAt?: string | null;
  password?: string;
};

export type PaginatedResponse = {
  employees: Employee[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalRecords: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

export const employeeService = {
  getAll: (page: number = 0, size: number = 5) =>
    axios.get<{ success: boolean; data: PaginatedResponse }>(
      `${API_URL}?page=${page}&size=${size}`
    ),

  create: (employee: Employee) =>
    axios.post<{ success: boolean; data: Employee }>(API_URL + "/add", employee),

  update: (id: number, employee: Employee) =>
    axios.put<{ success: boolean; data: Employee }>(
      `${API_URL}/update/${id}`,
      employee
    ),

  remove: (id: number) =>
    axios.delete<{ success: boolean; message: string }>(`${API_URL}/delete/${id}`),

};
