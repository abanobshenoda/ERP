/**
 * BME ERP - Shared Types
 * هذه الأنواع مشتركة بين Backend والFrontend
 */

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// Permission types
export interface Permission {
  id: string;
  name: string;
  description?: string;
  category: string;
  action: string;
  resource: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permission[];
  users: User[];
}

// Organization types
export interface Branch {
  id: string;
  name: string;
  code: string;
  address?: string;
  isActive: boolean;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  branchId: string;
  description?: string;
  isActive: boolean;
}

export interface Position {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  description?: string;
  isActive: boolean;
}

export interface CostCenter {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  description?: string;
  isActive: boolean;
}

// Pagination types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Audit Log types
export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT';

export interface AuditLog {
  id: string;
  userId: string;
  action: AuditAction;
  tableName?: string;
  recordId?: string;
  oldValue?: Record<string, unknown>;
  newValue?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

// Result types
export type Result<T, E = Error> =
  | { ok: true; data: T }
  | { ok: false; error: E };