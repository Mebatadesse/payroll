package com.payroll.service;

import com.payroll.dto.EmployeeDTO;
import com.payroll.model.Department;
import com.payroll.model.Employee;
import com.payroll.repository.DepartmentRepository;
import com.payroll.repository.EmployeeRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepo;
    private final DepartmentRepository departmentRepo;

    // ── Read ──────────────────────────────────────────────────────────────────

    public List<EmployeeDTO.Response> getAllActive() {
        return employeeRepo.findByActiveTrue().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public EmployeeDTO.Response getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public EmployeeDTO.Response getByEmployeeNumber(String number) {
        Employee emp = employeeRepo.findByEmployeeNumber(number)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Employee not found with number: " + number));
        return toResponse(emp);
    }

    public List<EmployeeDTO.Response> search(String q) {
        return employeeRepo.searchActive(q).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ── Write ─────────────────────────────────────────────────────────────────

    @Transactional
    public EmployeeDTO.Response create(EmployeeDTO.Request req) {
        Department dept = departmentRepo.findById(req.getDepartmentId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "Department not found: " + req.getDepartmentId()));

        Employee emp = Employee.builder()
                .employeeNumber(req.getEmployeeNumber())
                .name(req.getName())
                .position(req.getPosition())
                .department(dept)
                .basicSalary(req.getBasicSalary())
                .active(req.getActive() != null ? req.getActive() : true)
                .build();

        return toResponse(employeeRepo.save(emp));
    }

    @Transactional
    public EmployeeDTO.Response update(Long id, EmployeeDTO.Request req) {
        Employee emp = findOrThrow(id);
        Department dept = departmentRepo.findById(req.getDepartmentId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "Department not found: " + req.getDepartmentId()));

        emp.setEmployeeNumber(req.getEmployeeNumber());
        emp.setName(req.getName());
        emp.setPosition(req.getPosition());
        emp.setDepartment(dept);
        emp.setBasicSalary(req.getBasicSalary());
        if (req.getActive() != null) emp.setActive(req.getActive());

        return toResponse(employeeRepo.save(emp));
    }

    @Transactional
    public void delete(Long id) {
        Employee emp = findOrThrow(id);
        emp.setActive(false);          // soft-delete
        employeeRepo.save(emp);
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private Employee findOrThrow(Long id) {
        return employeeRepo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Employee not found: " + id));
    }

    public EmployeeDTO.Response toResponse(Employee emp) {
        return EmployeeDTO.Response.builder()
                .id(emp.getId())
                .employeeNumber(emp.getEmployeeNumber())
                .name(emp.getName())
                .position(emp.getPosition())
                .department(emp.getDepartment().getName())
                .departmentId(emp.getDepartment().getId())
                .basicSalary(emp.getBasicSalary())
                .active(emp.getActive())
                .build();
    }
}
