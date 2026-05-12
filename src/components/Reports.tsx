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
  CircularProgress,
  Alert,
} from '@mui/material';
import { dashboardApi, DashboardData } from '../api/client';
import './Reports.css';

export default function Reports() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    dashboardApi
      .getSummary()
      .then(setData)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">Failed to load reports: {error}</Alert>;
  }

  return (
    <Container maxWidth="lg" className="reports-container">
      <Typography variant="h4" className="page-title">Reports</Typography>
      <Typography variant="subtitle1" color="text.secondary" className="page-subtitle">
        Payroll summary and analytics
      </Typography>
      <Divider className="header-divider" />

      {/* Department Breakdown */}
      <Paper className="department-paper">
        <Typography variant="h6" gutterBottom>Department Breakdown</Typography>
        <TableContainer>
          <Table className="department-table">
            <TableHead>
              <TableRow className="table-header">
                <TableCell>Department</TableCell>
                <TableCell align="right">Employees</TableCell>
                <TableCell align="right">Total Payroll (ETB)</TableCell>
                <TableCell align="right">Average Salary (ETB)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.departmentStats.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No department data available.
                  </TableCell>
                </TableRow>
              ) : (
                data?.departmentStats.map((dept, idx) => (
                  <TableRow key={idx} hover>
                    <TableCell>{dept.department}</TableCell>
                    <TableCell align="right">{dept.employees}</TableCell>
                    <TableCell align="right">{dept.totalPayroll.toLocaleString()}</TableCell>
                    <TableCell align="right">{dept.avgSalary.toLocaleString()}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Recent Transactions */}
      <Paper className="transactions-paper">
        <Typography variant="h6" gutterBottom>Recent Transactions</Typography>
        <TableContainer>
          <Table className="transactions-table">
            <TableHead>
              <TableRow className="table-header">
                <TableCell>Employee</TableCell>
                <TableCell align="right">Net Salary (ETB)</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.recentPayrolls.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No recent transactions.
                  </TableCell>
                </TableRow>
              ) : (
                data?.recentPayrolls.map((row, idx) => (
                  <TableRow key={idx} hover>
                    <TableCell>{row.name}</TableCell>
                    <TableCell align="right">{row.net.toLocaleString()}</TableCell>
                    <TableCell>{row.date}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
}
