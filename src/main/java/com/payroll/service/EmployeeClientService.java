package com.payroll.service;

import com.payroll.dto.EmployeeDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
@RequiredArgsConstructor
public class EmployeeClientService {

    private final RestTemplate restTemplate;

    @Value("${employee.api.url}")
    private String employeeApiUrl;

    public EmployeeDTO.Response getEmployeeById(Long employeeId) {
        String url = employeeApiUrl + "/api/employees/" + employeeId;
        return restTemplate.getForObject(url, EmployeeDTO.Response.class);
    }
}