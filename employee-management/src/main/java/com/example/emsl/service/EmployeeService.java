package com.example.emsl.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.example.emsl.model.Employee;
import com.example.emsl.repository.EmployeeRepository;


@Service
public class EmployeeService {
private final EmployeeRepository repository;
public EmployeeService(EmployeeRepository repository){
	this.repository=repository;
}
public List <Employee>getAllEmployees(){
	return repository.findAll();
}
public Employee addEmployee(Employee employee) {
	return repository.save(employee);
}
public Employee getEmployeeById(Long id) {
	return repository.findById(id)
			.orElseThrow(()->
			new RuntimeException("Employee not Found"));
}
public Employee updateEmployee(
		Long id,Employee updatedEmployee) {
	Employee employee =getEmployeeById(id);
	
	employee.setFirstName(updatedEmployee.getFirstName());
	employee.setLastName(updatedEmployee.getLastName());
	employee.setEmail(updatedEmployee.getEmail());
	employee.setDepartment(updatedEmployee.getDepartment());
	employee.setSalary(updatedEmployee.getSalary());
	
	return repository.save(employee);
}
	public void deleteEmployee(Long id) {
		Employee employee=getEmployeeById(id);
		repository.delete(employee);
	}
}

