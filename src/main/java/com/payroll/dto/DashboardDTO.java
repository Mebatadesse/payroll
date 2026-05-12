package com.payroll.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardDTO {
    private long totalEmployees;
    private BigDecimal totalPayroll;
    private long payslipsGeneratedThisMonth;
    private String nextPayrollDate;
    private List<RecentPayrollRow> recentPayrolls;
    private List<DepartmentStat> departmentStats;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class RecentPayrollRow {
        private String name;
        private String department;
        private String date;
        private BigDecimal net;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class DepartmentStat {
        private String department;
        private long employees;
        private BigDecimal totalPayroll;
        private BigDecimal avgSalary;
    }
}
