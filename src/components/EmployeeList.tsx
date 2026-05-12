import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  CircularProgress,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  employeeApi,
  payrollApi,
  Employee,
  PayrollHistoryRow,
} from '../api/client';
import './EmployeePayslip.css';

export default function EmployeeList() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [payslipHistory, setPayslipHistory] = useState<PayrollHistoryRow[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    employeeApi
      .getAll()
      .then(setEmployees)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleViewPayslip = async (emp: Employee) => {
    setSelectedEmployee(emp);
    setDialogOpen(true);
    setHistoryLoading(true);
    try {
      const history = await payrollApi.getHistoryByEmployee(emp.id);
      setPayslipHistory(history);
    } catch {
      setPayslipHistory([]);
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedEmployee(null);
    setPayslipHistory([]);
  };

  const latestPayslip =
    payslipHistory.length > 0 ? payslipHistory[0] : null;

  return (
    <Container maxWidth="lg" className="payslip-container">
      <Typography variant="h4" className="page-title">Employee Payslips</Typography>
      <Typography variant="subtitle1" color="text.secondary" className="page-subtitle">
        View and print individual payslips
      </Typography>
      <Divider className="header-divider" />

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <Paper className="employee-table-paper">
          <TableContainer>
            <Table className="employee-table">
              <TableHead>
                <TableRow className="table-header">
                  <TableCell><strong>Employee ID</strong></TableCell>
                  <TableCell><strong>Employee Name</strong></TableCell>
                  <TableCell><strong>Department</strong></TableCell>
                  <TableCell><strong>Position</strong></TableCell>
                  <TableCell align="center"><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                      No employees found.
                    </TableCell>
                  </TableRow>
                ) : (
                  employees.map(emp => (
                    <TableRow key={emp.id} hover>
                      <TableCell>{emp.employeeNumber}</TableCell>
                      <TableCell>{emp.name}</TableCell>
                      <TableCell>{emp.department}</TableCell>
                      <TableCell>{emp.position}</TableCell>
                      <TableCell align="center">
                        <Button
                          variant="contained"
                          size="small"
                          className="view-button"
                          onClick={() => handleViewPayslip(emp)}
                        >
                          View Payslip
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Payslip Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle className="dialog-title">
          Payslip
          <IconButton aria-label="close" onClick={handleCloseDialog} className="close-button">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {historyLoading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : selectedEmployee && (
            <div className="payslip-modal-content">
              {/* Employee details */}
              <div className="payslip-header">
                <h3>Employee Details</h3>
                <div className="details-grid">
                  <p><strong>Employee ID:</strong> {selectedEmployee.employeeNumber}</p>
                  <p><strong>Name:</strong> {selectedEmployee.name}</p>
                  <p><strong>Department:</strong> {selectedEmployee.department}</p>
                  <p><strong>Position:</strong> {selectedEmployee.position}</p>
                  {latestPayslip && (
                    <p><strong>Latest Pay Period:</strong> {latestPayslip.payPeriod}</p>
                  )}
                </div>
              </div>

              {/* Latest payslip detail (fetched from /api/payroll/{id}) */}
              {latestPayslip ? (
                <LatestPayslipDetail payslipId={latestPayslip.id} />
              ) : (
                <Box py={2}>
                  <Typography color="text.secondary">
                    No payroll records found for this employee.
                  </Typography>
                </Box>
              )}

              {/* Full salary history */}
              {payslipHistory.length > 0 && (
                <div className="salary-history-modal">
                  <h3>Salary History</h3>
                  <table className="history-table">
                    <thead>
                      <tr>
                        <th>Pay Period</th>
                        <th>Net Salary (ETB)</th>
                        <th>Date Calculated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payslipHistory.map(row => (
                        <tr key={row.id}>
                          <td>{row.payPeriod}</td>
                          <td>{row.netSalary.toLocaleString()}</td>
                          <td>{row.dateCalculated}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
}

/** Fetches full breakdown for the most recent payslip */
function LatestPayslipDetail({ payslipId }: { payslipId: number }) {
  const [detail, setDetail] = useState<import('../api/client').PayrollResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    payrollApi
      .getById(payslipId)
      .then(setDetail)
      .finally(() => setLoading(false));
  }, [payslipId]);

  if (loading) return <CircularProgress size={20} />;
  if (!detail) return null;

  const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2 });

  return (
    <>
      <div className="payslip-earnings">
        <h3>Earnings</h3>
        <div className="row"><span>Basic Salary:</span><span>ETB {fmt(detail.basicSalary)}</span></div>
        <div className="row"><span>Bonus:</span><span>ETB {fmt(detail.bonus)}</span></div>
        <div className="row"><span>Overtime Pay:</span><span>ETB {fmt(detail.overtimePay)}</span></div>
        <div className="total-row">
          <span>Total Earnings:</span><span>ETB {fmt(detail.totalEarnings)}</span>
        </div>
      </div>

      <div className="payslip-deductions">
        <h3>Deductions</h3>
        <div className="row"><span>Tax:</span><span>ETB {fmt(detail.tax)}</span></div>
        <div className="row"><span>Insurance:</span><span>ETB {fmt(detail.insurance)}</span></div>
        <div className="row"><span>Other Deductions:</span><span>ETB {fmt(detail.otherDeductions)}</span></div>
        <div className="total-row">
          <span>Total Deductions:</span><span>ETB {fmt(detail.totalDeductions)}</span>
        </div>
      </div>

      <div className="net-salary-box">
        <span>Net Salary:</span>
        <span>ETB {fmt(detail.netSalary)}</span>
      </div>
    </>
  );
}
