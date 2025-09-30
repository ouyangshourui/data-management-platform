package com.example.datamanagement.service;

import com.example.datamanagement.model.Department;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface DepartmentService {
    
    Page<Department> getAllDepartments(Pageable pageable);
    
    Page<Department> searchDepartments(String keyword, Pageable pageable);
    
    Department getDepartmentById(Long id);
    
    Department getDepartmentByCode(String code);
    
    Department createDepartment(Department department);
    
    Department updateDepartment(Long id, Department departmentDetails);
    
    void deleteDepartment(Long id);
    
    boolean isDepartmentCodeExists(String code);
}