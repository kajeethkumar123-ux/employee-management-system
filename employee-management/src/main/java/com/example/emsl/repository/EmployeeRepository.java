package com.example.emsl.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.emsl.model.Employee;
public interface EmployeeRepository 
extends JpaRepository<Employee,Long>{
}
