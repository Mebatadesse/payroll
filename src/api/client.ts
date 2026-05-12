const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const json = await res.json();

  if (!res.ok || !json.success) {
    throw new Error(json.message ?? `Request failed: ${res.status}`);
  }

  return json.data as T;
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface Employee {
  id: number;
  employeeNumber: string;
  name: string;
  position: string;
  department: string;
  departmentId: number;
  basicSalary: number;
  active: boolean;
}

export interface PayrollResponse {
  id: number;
  employeeId: number;
  employeeName: string;
  department: string;
  payPeriod: string;
  basicSalary: number;
  bonus: number;
  overtimePay: number;
  totalEarnings: number;
  tax: number;
  insurance: number;
  otherDeductions: number;
  totalDeductions: number;
  netSalary: number;
  dateCalculated: string;
}

export interface PayrollHistoryRow {
  id: number;
  employeeName: string;
  netSalary: number;
  payPeriod: string;
  dateCalculated: string;
}

export interface DashboardData {
  totalEmployees: number;
  totalPayroll: number;
  payslipsGeneratedThisMonth: number;
  nextPayrollDate: string;
  recentPayrolls: { name: string; department: string; date: string; net: number }[];
  departmentStats: {
    department: string;
    employees: number;
    totalPayroll: number;
    avgSalary: number;
  }[];
}

export interface Department {
  id: number;
  name: string;
}

// ── Employees ─────────────────────────────────────────────────────────────────

export const employeeApi = {
  getAll: (search?: string) =>
    request<Employee[]>(`/api/employees${search ? `?search=${encodeURIComponent(search)}` : ''}`),

  getByNumber: (number: string) =>
    request<Employee>(`/api/employees/number/${encodeURIComponent(number)}`),

  getById: (id: number) => request<Employee>(`/api/employees/${id}`),

  create: (body: Omit<Employee, 'id' | 'active' | 'department'> & { departmentId: number }) =>
    request<Employee>('/api/employees', { method: 'POST', body: JSON.stringify(body) }),

  update: (id: number, body: Partial<Employee>) =>
    request<Employee>(`/api/employees/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  delete: (id: number) => request<null>(`/api/employees/${id}`, { method: 'DELETE' }),
};

// ── Payroll ───────────────────────────────────────────────────────────────────

export interface PayrollRequest {
  employeeId: number;
  payPeriod: string;
  basicSalary: number;
  bonus: number;
  overtimePay: number;
  tax: number;
  insurance: number;
  otherDeductions: number;
}

export const payrollApi = {
  calculate: (body: PayrollRequest) =>
    request<PayrollResponse>('/api/payroll/calculate', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getHistory: (search?: string) =>
    request<PayrollHistoryRow[]>(
      `/api/payroll/history${search ? `?search=${encodeURIComponent(search)}` : ''}`
    ),

  getById: (id: number) => request<PayrollResponse>(`/api/payroll/${id}`),

  getHistoryByEmployee: (employeeId: number) =>
    request<PayrollHistoryRow[]>(`/api/payroll/history/employee/${employeeId}`),
};

// ── Dashboard ─────────────────────────────────────────────────────────────────

export const dashboardApi = {
  getSummary: () => request<DashboardData>('/api/dashboard'),
};

// ── Departments ───────────────────────────────────────────────────────────────

export const departmentApi = {
  getAll: () => request<Department[]>('/api/departments'),
};
