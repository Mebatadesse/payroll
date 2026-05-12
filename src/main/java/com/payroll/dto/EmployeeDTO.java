package com.payroll.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;

public class EmployeeDTO {

    /** Request payload for create / update */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotBlank(message = "Employee number is required")
        private String employeeNumber;

        @NotBlank(message = "Name is required")
        private String name;

        @NotBlank(message = "Position is required")
        private String position;

        @NotNull(message = "Department ID is required")
        private Long departmentId;

        @NotNull(message = "Basic salary is required")
        @DecimalMin(value = "0.01", message = "Salary must be greater than zero")
        private BigDecimal basicSalary;

        private Boolean active;
    }

    /** Response payload */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String employeeNumber;
        private String name;
        private String position;
        private String department;
        private Long departmentId;
        private BigDecimal basicSalary;
        private Boolean active;
    }
}
