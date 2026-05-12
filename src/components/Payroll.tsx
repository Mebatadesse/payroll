import React, { useState } from 'react';
import { Container, Typography, Box, Divider, Alert } from '@mui/material';
import { Calculate as CalculateIcon, Search as SearchIcon } from '@mui/icons-material';
import { employeeApi, payrollApi, Employee, PayrollResponse } from '../api/client';
import './Payroll.css';

const getCurrentPayPeriod = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  return `${fmt(firstDay)} – ${fmt(lastDay)}`;
};

const formatCurrency = (value: number): string =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

interface FormState {
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;
  basicSalary: number;
  bonus: number;
  overtimePay: number;
  tax: number;
  insurance: number;
  otherDeductions: number;
}

const EMPTY_FORM: FormState = {
  employeeId: '',
  employeeName: '',
  department: '',
  position: '',
  basicSalary: 0,
  bonus: 0,
  overtimePay: 0,
  tax: 0,
  insurance: 0,
  otherDeductions: 0,
};

export default function Payroll() {
  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);
  const [resolvedEmployeeId, setResolvedEmployeeId] = useState<number | null>(null);
  const [recentCalculations, setRecentCalculations] = useState<PayrollResponse[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fetchingEmployee, setFetchingEmployee] = useState(false);
  const [calculating, setCalculating] = useState(false);

  const totalEarnings   = formData.basicSalary + formData.bonus + formData.overtimePay;
  const totalDeductions = formData.tax + formData.insurance + formData.otherDeductions;
  const netSalary       = totalEarnings - totalDeductions;
  const currentPayPeriod = getCurrentPayPeriod();

  const flash = (setter: (m: string | null) => void, msg: string) => {
    setter(msg);
    setTimeout(() => setter(null), 4000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const textFields = ['employeeId', 'employeeName', 'department', 'position'];
    setFormData(prev => ({
      ...prev,
      [name]: textFields.includes(name) ? value : value === '' ? 0 : parseFloat(value),
    }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleFetchEmployee = async () => {
    const id = formData.employeeId.trim();
    if (!id) {
      flash(setErrorMessage, 'Please enter an Employee ID to fetch.');
      return;
    }
    setFetchingEmployee(true);
    try {
      const emp: Employee = await employeeApi.getByNumber(id);
      setResolvedEmployeeId(emp.id);
      setFormData(prev => ({
        ...prev,
        employeeName: emp.name,
        department: emp.department,
        position: emp.position,
        basicSalary: emp.basicSalary,
        bonus: 0,
        overtimePay: 0,
        tax: 0,
        insurance: 0,
        otherDeductions: 0,
      }));
      flash(setSuccessMessage, `Employee ${id} loaded. Adjust values then click Calculate.`);
    } catch (err: any) {
      flash(setErrorMessage, err.message ?? 'Employee not found.');
    } finally {
      setFetchingEmployee(false);
    }
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM);
    setResolvedEmployeeId(null);
    flash(setSuccessMessage, 'Form reset.');
  };

  const handleCalculate = async () => {
    if (!resolvedEmployeeId) {
      flash(setErrorMessage, 'Please fetch a valid employee first.');
      return;
    }
    setCalculating(true);
    try {
      const result = await payrollApi.calculate({
        employeeId: resolvedEmployeeId,
        payPeriod: currentPayPeriod,
        basicSalary: formData.basicSalary,
        bonus: formData.bonus,
        overtimePay: formData.overtimePay,
        tax: formData.tax,
        insurance: formData.insurance,
        otherDeductions: formData.otherDeductions,
      });
      setRecentCalculations(prev => [result, ...prev]);
      flash(setSuccessMessage, `Payroll saved! Net Salary: ETB ${formatCurrency(result.netSalary)}`);
    } catch (err: any) {
      flash(setErrorMessage, err.message ?? 'Calculation failed.');
    } finally {
      setCalculating(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <div className="payroll-header">
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Payroll Management System
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" className="payroll-subtitle">
          Dashboard / Calculate Payroll
        </Typography>
        <Divider sx={{ mt: 1 }} />
      </div>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccessMessage(null)}>
          {successMessage}
        </Alert>
      )}
      {errorMessage && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setErrorMessage(null)}>
          {errorMessage}
        </Alert>
      )}

      <div className="payroll-two-columns">
        {/* Left – Payroll Information */}
        <div className="payroll-column">
          <div className="payroll-card">
            <div className="card-title">Payroll Information</div>

            {/* Employee ID + Fetch */}
            <div className="fetch-row">
              <input
                type="text"
                className="form-control employee-id-input"
                placeholder="Employee ID (e.g. EMP-105)"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleInputChange}
              />
              <button
                className="fetch-btn"
                onClick={handleFetchEmployee}
                disabled={fetchingEmployee}
              >
                <SearchIcon fontSize="small" />
                {fetchingEmployee ? 'Loading…' : 'Fetch'}
              </button>
            </div>

            {/* Read-only employee info */}
            {formData.employeeName && (
              <>
                <div className="form-group">
                  <label>Employee Name</label>
                  <input className="form-control" value={formData.employeeName} readOnly />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input className="form-control" value={formData.department} readOnly />
                </div>
                <div className="form-group">
                  <label>Position</label>
                  <input className="form-control" value={formData.position} readOnly />
                </div>
              </>
            )}

            {/* Earnings */}
            <p className="section-title">Earnings</p>
            {(['basicSalary', 'bonus', 'overtimePay'] as const).map(field => (
              <div className="form-group" key={field}>
                <label>
                  {field === 'basicSalary' ? 'Basic Salary (ETB)'
                    : field === 'bonus' ? 'Bonus (ETB)'
                    : 'Overtime Pay (ETB)'}
                </label>
                <input
                  type="number"
                  className="form-control"
                  name={field}
                  value={formData[field] || ''}
                  onChange={handleInputChange}
                  min={0}
                  placeholder="0"
                />
              </div>
            ))}

            {/* Deductions */}
            <p className="section-title">Deductions</p>
            {(['tax', 'insurance', 'otherDeductions'] as const).map(field => (
              <div className="form-group" key={field}>
                <label>
                  {field === 'tax' ? 'Tax (ETB)'
                    : field === 'insurance' ? 'Insurance (ETB)'
                    : 'Other Deductions (ETB)'}
                </label>
                <input
                  type="number"
                  className="form-control"
                  name={field}
                  value={formData[field] || ''}
                  onChange={handleInputChange}
                  min={0}
                  placeholder="0"
                />
              </div>
            ))}

            <div className="button-row">
              <button
                className="btn-primary"
                onClick={handleCalculate}
                disabled={calculating || !resolvedEmployeeId}
              >
                <CalculateIcon fontSize="small" style={{ marginRight: 8 }} />
                {calculating ? 'Saving…' : 'Calculate Salary'}
              </button>
              <button className="btn-secondary" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Right – Payslip Preview */}
        <div className="payroll-column">
          <div className="payroll-card">
            <div className="card-title">Payslip Preview</div>

            <div className="payslip-earnings-card">
              <h6>Earnings</h6>
              <div className="earnings-row">
                <span>Basic Salary:</span>
                <span>ETB {formatCurrency(formData.basicSalary)}</span>
              </div>
              <div className="earnings-row">
                <span>Bonus:</span>
                <span>ETB {formatCurrency(formData.bonus)}</span>
              </div>
              <div className="earnings-row">
                <span>Overtime Pay:</span>
                <span>ETB {formatCurrency(formData.overtimePay)}</span>
              </div>
              <div className="total-earnings">
                <span>Total Earnings:</span>
                <span>ETB {formatCurrency(totalEarnings)}</span>
              </div>

              <h6 style={{ marginTop: '1rem' }}>Deductions</h6>
              <div className="deductions-row">
                <span>Tax:</span>
                <span>ETB {formatCurrency(formData.tax)}</span>
              </div>
              <div className="deductions-row">
                <span>Insurance:</span>
                <span>ETB {formatCurrency(formData.insurance)}</span>
              </div>
              <div className="deductions-row">
                <span>Other Deductions:</span>
                <span>ETB {formatCurrency(formData.otherDeductions)}</span>
              </div>
              <div className="total-deductions">
                <span>Total Deductions:</span>
                <span>ETB {formatCurrency(totalDeductions)}</span>
              </div>

              <div className="net-salary-box">
                <span>Net Salary:</span>
                <span style={{ color: '#1976d2', fontWeight: 'bold' }}>
                  ETB {formatCurrency(netSalary)}
                </span>
              </div>
            </div>

            {/* Recent calculations for this session */}
            {recentCalculations.length > 0 && (
              <Box mt={3}>
                <Typography variant="subtitle2" fontWeight={600} mb={1}>
                  Calculated This Session
                </Typography>
                {recentCalculations.map(calc => (
                  <Box
                    key={calc.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      py: 0.75,
                      borderBottom: '1px solid #e9ecef',
                      fontSize: '0.875rem',
                    }}
                  >
                    <span>{calc.employeeName} · {calc.payPeriod}</span>
                    <span style={{ color: '#1976d2', fontWeight: 600 }}>
                      ETB {formatCurrency(calc.netSalary)}
                    </span>
                  </Box>
                ))}
              </Box>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
