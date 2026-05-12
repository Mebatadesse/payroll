package com.payroll.controller;

import com.payroll.dto.ApiResponse;
import com.payroll.dto.PayrollDTO;
import com.payroll.service.PayrollService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@RequiredArgsConstructor
public class PayrollController {

    private final PayrollService payrollService;

    /**
     * POST /api/payroll/calculate
     * Calculates net salary and persists the record.
     */
    @PostMapping("/calculate")
    public ResponseEntity<ApiResponse<PayrollDTO.Response>> calculate(
            @Valid @RequestBody PayrollDTO.Request req) {

        PayrollDTO.Response result = payrollService.calculate(req);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Payroll calculated successfully", result));
    }

    /**
     * GET /api/payroll/history
     * Returns all payroll history rows, optionally filtered by search query.
     */
    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<PayrollDTO.HistoryRow>>> getHistory(
            @RequestParam(required = false) String search) {

        List<PayrollDTO.HistoryRow> rows = (search != null && !search.isBlank())
                ? payrollService.searchHistory(search)
                : payrollService.getAllHistory();

        return ResponseEntity.ok(ApiResponse.ok(rows));
    }

    /**
     * GET /api/payroll/history/employee/{employeeId}
     * Payroll history for a specific employee (used in payslip modal).
     */
    @GetMapping("/history/employee/{employeeId}")
    public ResponseEntity<ApiResponse<List<PayrollDTO.HistoryRow>>> getByEmployee(
            @PathVariable Long employeeId) {
        return ResponseEntity.ok(ApiResponse.ok(
                payrollService.getHistoryByEmployee(employeeId)));
    }

    /**
     * GET /api/payroll/{id}
     * Full detail for one payroll record.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PayrollDTO.Response>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(payrollService.getById(id)));
    }
}
