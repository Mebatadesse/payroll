package com.payroll.service;

import com.payroll.dto.EmployeeDTO;
import com.payroll.dto.PayrollDTO;
import com.payroll.model.PayrollRecord;
import com.payroll.repository.PayrollRecordRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PayrollService {

    private final PayrollRecordRepository payrollRepo;
    private final EmployeeClientService employeeClientService; // ← replaces employeeRepo

    // ── Calculate & Save ──────────────────────────────────────────────────────

    @Transactional
    public PayrollDTO.Response calculate(PayrollDTO.Request req) {

        // Fetch employee from the other group's API
        EmployeeDTO.Response emp = employeeClientService.getEmployeeById(req.getEmployeeId());
        if (emp == null) {
            throw new EntityNotFoundException("Employee not found: " + req.getEmployeeId());
        }

        BigDecimal totalEarnings = req.getBasicSalary()
                .add(req.getBonus())
                .add(req.getOvertimePay());

        BigDecimal totalDeductions = req.getTax()
                .add(req.getInsurance())
                .add(req.getOtherDeductions());

        BigDecimal netSalary = totalEarnings.subtract(totalDeductions);

        PayrollRecord record = PayrollRecord.builder()
                .employeeId(emp.getId())           // ← from API
                .employeeName(emp.getName())        // ← from API
                .department(emp.getDepartment())    // ← from API
                .payPeriod(req.getPayPeriod())
                .basicSalary(req.getBasicSalary())
                .bonus(req.getBonus())
                .overtimePay(req.getOvertimePay())
                .tax(req.getTax())
                .insurance(req.getInsurance())
                .otherDeductions(req.getOtherDeductions())
                .netSalary(netSalary)
                .dateCalculated(LocalDate.now())
                .build();

        return toResponse(payrollRepo.save(record));
    }

    // ── Read ──────────────────────────────────────────────────────────────────

    public List<PayrollDTO.HistoryRow> getAllHistory() {
        return payrollRepo.findAllByOrderByDateCalculatedDesc().stream()
                .map(this::toHistoryRow)
                .collect(Collectors.toList());
    }

    public List<PayrollDTO.HistoryRow> searchHistory(String q) {
        return payrollRepo.searchHistory(q).stream()
                .map(this::toHistoryRow)
                .collect(Collectors.toList());
    }

    public List<PayrollDTO.HistoryRow> getHistoryByEmployee(Long employeeId) {
        return payrollRepo.findByEmployeeIdOrderByDateCalculatedDesc(employeeId).stream()
                .map(this::toHistoryRow)
                .collect(Collectors.toList());
    }

    public PayrollDTO.Response getById(Long id) {
        return toResponse(payrollRepo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Payroll record not found: " + id)));
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private PayrollDTO.Response toResponse(PayrollRecord r) {
        BigDecimal totalEarnings   = r.getBasicSalary().add(r.getBonus()).add(r.getOvertimePay());
        BigDecimal totalDeductions = r.getTax().add(r.getInsurance()).add(r.getOtherDeductions());

        return PayrollDTO.Response.builder()
                .id(r.getId())
                .employeeId(r.getEmployeeId())        // ← direct field now
                .employeeName(r.getEmployeeName())    // ← direct field now
                .department(r.getDepartment())        // ← direct field now
                .payPeriod(r.getPayPeriod())
                .basicSalary(r.getBasicSalary())
                .bonus(r.getBonus())
                .overtimePay(r.getOvertimePay())
                .totalEarnings(totalEarnings)
                .tax(r.getTax())
                .insurance(r.getInsurance())
                .otherDeductions(r.getOtherDeductions())
                .totalDeductions(totalDeductions)
                .netSalary(r.getNetSalary())
                .dateCalculated(r.getDateCalculated())
                .build();
    }

    private PayrollDTO.HistoryRow toHistoryRow(PayrollRecord r) {
        return PayrollDTO.HistoryRow.builder()
                .id(r.getId())
                .employeeName(r.getEmployeeName())    // ← direct field now
                .netSalary(r.getNetSalary())
                .payPeriod(r.getPayPeriod())
                .dateCalculated(r.getDateCalculated())
                .build();
    }
}