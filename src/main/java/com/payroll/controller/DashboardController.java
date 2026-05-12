package com.payroll.controller;

import com.payroll.dto.ApiResponse;
import com.payroll.dto.DashboardDTO;
import com.payroll.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    /** GET /api/dashboard  – summary stats for the Dashboard component */
    @GetMapping
    public ResponseEntity<ApiResponse<DashboardDTO>> getSummary() {
        return ResponseEntity.ok(ApiResponse.ok(dashboardService.getSummary()));
    }
}
