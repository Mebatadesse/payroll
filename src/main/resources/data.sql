-- Departments
INSERT INTO department (id, name) VALUES (1, 'Information Technology');
INSERT INTO department (id, name) VALUES (2, 'Finance');
INSERT INTO department (id, name) VALUES (3, 'Human Resources');
INSERT INTO department (id, name) VALUES (4, 'Marketing');
INSERT INTO department (id, name) VALUES (5, 'Operations');

-- Employees (matching frontend mock data)
INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (101, 'EMP-101', 'Abebe Kebede',    'Software Engineer',     1, 12000.00, true);

INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (102, 'EMP-102', 'Selam Tesfaye',   'Finance Manager',       2, 22000.00, true);

INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (103, 'EMP-103', 'Daniel Bekele',   'HR Officer',            3, 10000.00, true);

INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (104, 'EMP-104', 'Hirut Alemu',     'Senior Developer',      1, 13000.00, true);

INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (105, 'EMP-105', 'Meseret Tadesse', 'Marketing Specialist',  4, 15000.00, true);

INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (106, 'EMP-106', 'Tigist Worku',    'Finance Analyst',       2, 24000.00, true);

INSERT INTO employee (id, employee_number, name, position, department_id, basic_salary, active)
VALUES (107, 'EMP-107', 'Biruk Alemu',     'Operations Lead',       5, 16000.00, true);

-- Payroll History (matching frontend PayrollHistory.tsx data)
INSERT INTO payroll_record (employee_id, pay_period, basic_salary, bonus, overtime_pay,
                            tax, insurance, other_deductions, net_salary, date_calculated)
VALUES (101, 'May 2024',   12000.00, 2000.00, 500.00, 800.00, 150.00,  50.00, 13500.00, '2024-05-31');

INSERT INTO payroll_record (employee_id, pay_period, basic_salary, bonus, overtime_pay,
                            tax, insurance, other_deductions, net_salary, date_calculated)
VALUES (106, 'May 2024',   24000.00, 5000.00, 800.00, 900.00, 250.00, 150.00, 28500.00, '2024-05-31');

INSERT INTO payroll_record (employee_id, pay_period, basic_salary, bonus, overtime_pay,
                            tax, insurance, other_deductions, net_salary, date_calculated)
VALUES (107, 'April 2024', 16000.00, 2000.00, 600.00, 700.00, 150.00,  50.00, 18900.00 ,'2024-04-30');

INSERT INTO payroll_record (employee_id, pay_period, basic_salary, bonus, overtime_pay,
                            tax, insurance, other_deductions, net_salary, date_calculated)
VALUES (102, 'May 2024',   22000.00, 5000.00, 800.00, 900.00, 250.00, 150.00, 15000.00, '2024-05-30');

INSERT INTO payroll_record (employee_id, pay_period, basic_salary, bonus, overtime_pay,
                            tax, insurance, other_deductions, net_salary, date_calculated)
VALUES (103, 'April 2024', 10000.00, 2000.00, 400.00, 400.00, 100.00, 100.00, 11800.00, '2024-04-29');

INSERT INTO payroll_record (employee_id, pay_period, basic_salary, bonus, overtime_pay,
                            tax, insurance, other_deductions, net_salary, date_calculated)
VALUES (105, 'May 2024',   15000.00, 1500.00, 600.00, 1500.00, 350.00, 200.00, 14800.00, '2024-05-30');
