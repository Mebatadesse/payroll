import React, { useEffect, useState } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material';
import { dashboardApi, DashboardData } from '../api/client';
import './Dashboard.css';

export default function Dashboard() {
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
    return <Alert severity="error">Failed to load dashboard: {error}</Alert>;
  }

  return (
    <Box className="dashboard-container">
      <Typography variant="h4" className="dashboard-title">Dashboard</Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} className="summary-cards">
        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card card-blue">
            <CardContent>
              <Typography color="textSecondary" variant="subtitle2">TOTAL EMPLOYEES</Typography>
              <Typography variant="h4" fontWeight="bold">{data?.totalEmployees ?? 0}</Typography>
              <Typography variant="body2" color="textSecondary">Active Employees</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card card-green">
            <CardContent>
              <Typography color="textSecondary" variant="subtitle2">TOTAL PAYROLL</Typography>
              <Typography variant="h4" fontWeight="bold">
                {(data?.totalPayroll ?? 0).toLocaleString()}
              </Typography>
              <Typography variant="body2" color="textSecondary">ETB This Month</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card card-orange">
            <CardContent>
              <Typography color="textSecondary" variant="subtitle2">PAYSLIPS GENERATED</Typography>
              <Typography variant="h4" fontWeight="bold">
                {data?.payslipsGeneratedThisMonth ?? 0}
              </Typography>
              <Typography variant="body2" color="textSecondary">This Month</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card card-purple">
            <CardContent>
              <Typography color="textSecondary" variant="subtitle2">NEXT PAYROLL DATE</Typography>
              <Typography variant="h6" fontWeight="bold">{data?.nextPayrollDate ?? '—'}</Typography>
              <Typography variant="body2" color="textSecondary">End of month</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Payroll Table */}
      <Paper className="recent-payroll-paper">
        <Typography variant="h6" gutterBottom>Recent Payroll Calculations</Typography>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow className="table-header">
                <TableCell>Employee Name</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Net Salary (ETB)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.recentPayrolls.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No recent payroll records.
                  </TableCell>
                </TableRow>
              ) : (
                data?.recentPayrolls.map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.department}</TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell align="right">{row.net.toLocaleString()}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
