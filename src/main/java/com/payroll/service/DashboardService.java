package com.payroll.service;

import com.payroll.dto.DashboardDTO;
import com.payroll.model.Department;
import com.payroll.model.Employee;
import com.payroll.repository.DepartmentRepository;
import com.payroll.repository.EmployeeRepository;
import com.payroll.repository.PayrollRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final EmployeeRepository employeeRepo;
    private final PayrollRecordRepository payrollRepo;
    private final DepartmentRepository departmentRepo;

    public DashboardDTO getSummary() {
        LocalDate now        = LocalDate.now();
        LocalDate monthStart = now.withDayOfMonth(1);
        LocalDate monthEnd   = now.withDayOfMonth(now.lengthOfMonth());

        // Next payroll date = last day of current month
        String nextPayroll = monthEnd.format(DateTimeFormatter.ofPattern("MMM d, yyyy"));

        // Recent payroll rows (last 5)
        List<DashboardDTO.RecentPayrollRow> recent = payrollRepo
                .findAllByOrderByDateCalculatedDesc()
                .stream()
                .limit(5)
                .map(r -> DashboardDTO.RecentPayrollRow.builder()
                        .name(r.getEmployeeName())          // FIXED
                        .department(r.getDepartment())      // FIXED
                        .date(r.getDateCalculated() != null
                                ? r.getDateCalculated().toString() : "")
                        .net(r.getNetSalary())
                        .build())
                .collect(Collectors.toList());

        // Department stats
        List<DashboardDTO.DepartmentStat> deptStats = departmentRepo.findAll().stream()
                .map(dept -> {
                    List<Employee> emps = dept.getEmployees().stream()
                            .filter(Employee::getActive)
                            .collect(Collectors.toList());
                    long count = emps.size();
                    BigDecimal total = emps.stream()
                            .map(Employee::getBasicSalary)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);
                    BigDecimal avg = count > 0
                            ? total.divide(BigDecimal.valueOf(count), 2, RoundingMode.HALF_UP)
                            : BigDecimal.ZERO;
                    return DashboardDTO.DepartmentStat.builder()
                            .department(dept.getName())
                            .employees(count)
                            .totalPayroll(total)
                            .avgSalary(avg)
                            .build();
                })
                .collect(Collectors.toList());

        return DashboardDTO.builder()
                .totalEmployees(employeeRepo.countByActiveTrue())
                .totalPayroll(payrollRepo.sumNetSalaryByDateRange(monthStart, monthEnd))
                .payslipsGeneratedThisMonth(payrollRepo.countByDateRange(monthStart, monthEnd))
                .nextPayrollDate(nextPayroll)
                .recentPayrolls(recent)
                .departmentStats(deptStats)
                .build();
    }
}
