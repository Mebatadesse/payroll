package com.payroll.repository;

import com.payroll.model.PayrollRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface PayrollRecordRepository extends JpaRepository<PayrollRecord, Long> {

    List<PayrollRecord> findAllByOrderByDateCalculatedDesc();

    List<PayrollRecord> findByEmployeeIdOrderByDateCalculatedDesc(Long employeeId);

    @Query("SELECT COUNT(p) FROM PayrollRecord p WHERE p.dateCalculated >= :from AND p.dateCalculated <= :to")
    long countByDateRange(LocalDate from, LocalDate to);

    @Query("SELECT COALESCE(SUM(p.netSalary), 0) FROM PayrollRecord p " +
           "WHERE p.dateCalculated >= :from AND p.dateCalculated <= :to")
    BigDecimal sumNetSalaryByDateRange(LocalDate from, LocalDate to);

    @Query("SELECT p FROM PayrollRecord p WHERE " +
           "(LOWER(p.employeeName) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           " LOWER(p.payPeriod)     LIKE LOWER(CONCAT('%', :q, '%'))) " +
           "ORDER BY p.dateCalculated DESC")
    List<PayrollRecord> searchHistory(String q);
}
