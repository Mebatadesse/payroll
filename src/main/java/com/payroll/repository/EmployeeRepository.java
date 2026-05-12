package com.payroll.repository;

import com.payroll.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    Optional<Employee> findByEmployeeNumber(String employeeNumber);

    List<Employee> findByActiveTrue();

    long countByActiveTrue();

    @Query("SELECT e FROM Employee e WHERE e.active = true AND " +
           "(LOWER(e.name) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           " LOWER(e.employeeNumber) LIKE LOWER(CONCAT('%', :q, '%')))")
    List<Employee> searchActive(String q);
}
