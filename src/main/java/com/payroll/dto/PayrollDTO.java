package com.payroll.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PayrollDTO {

    /** Request for calculating / saving a payroll record */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotNull(message = "Employee ID is required")
        private Long employeeId;

        @NotBlank(message = "Pay period is required")
        private String payPeriod;

        @NotNull @DecimalMin("0.00") private BigDecimal basicSalary;
        @DecimalMin("0.00") @Builder.Default private BigDecimal bonus         = BigDecimal.ZERO;
        @DecimalMin("0.00") @Builder.Default private BigDecimal overtimePay   = BigDecimal.ZERO;
        @DecimalMin("0.00") @Builder.Default private BigDecimal tax            = BigDecimal.ZERO;
        @DecimalMin("0.00") @Builder.Default private BigDecimal insurance      = BigDecimal.ZERO;
        @DecimalMin("0.00") @Builder.Default private BigDecimal otherDeductions= BigDecimal.ZERO;
    }

    /** Full payroll response (used in history list and calculate result) */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private Long employeeId;
        private String employeeName;
        private String department;
        private String payPeriod;
        private BigDecimal basicSalary;
        private BigDecimal bonus;
        private BigDecimal overtimePay;
        private BigDecimal totalEarnings;
        private BigDecimal tax;
        private BigDecimal insurance;
        private BigDecimal otherDeductions;
        private BigDecimal totalDeductions;
        private BigDecimal netSalary;
        private LocalDate dateCalculated;
    }

    /** Lightweight row used in the history table */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class HistoryRow {
        private Long id;
        private String employeeName;
        private BigDecimal netSalary;
        private String payPeriod;
        private LocalDate dateCalculated;
    }
}
