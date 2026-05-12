package com.payroll.controller;

import com.payroll.dto.ApiResponse;
import com.payroll.dto.EmployeeDTO;
import com.payroll.service.EmployeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    /** GET /api/employees  – list all active employees */
    @GetMapping
    public ResponseEntity<ApiResponse<List<EmployeeDTO.Response>>> getAll(
            @RequestParam(required = false) String search) {

        List<EmployeeDTO.Response> result = (search != null && !search.isBlank())
                ? employeeService.search(search)
                : employeeService.getAllActive();

        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    /** GET /api/employees/{id}  – get by database ID */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeDTO.Response>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(employeeService.getById(id)));
    }

    /** GET /api/employees/number/{number}  – fetch by employee number (used by Payroll form) */
    @GetMapping("/number/{number}")
    public ResponseEntity<ApiResponse<EmployeeDTO.Response>> getByNumber(
            @PathVariable String number) {
        return ResponseEntity.ok(ApiResponse.ok(employeeService.getByEmployeeNumber(number)));
    }

    /** POST /api/employees  – create */
    @PostMapping
    public ResponseEntity<ApiResponse<EmployeeDTO.Response>> create(
            @Valid @RequestBody EmployeeDTO.Request req) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Employee created successfully",
                        employeeService.create(req)));
    }

    /** PUT /api/employees/{id}  – update */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeDTO.Response>> update(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeDTO.Request req) {
        return ResponseEntity.ok(ApiResponse.ok("Employee updated successfully",
                employeeService.update(id, req)));
    }

    /** DELETE /api/employees/{id}  – soft-delete */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        employeeService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Employee deactivated", null));
    }
}
