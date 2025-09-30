package com.example.datamanagement.repository;

import com.example.datamanagement.model.Department;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
    
    Optional<Department> findByCode(String code);
    
    boolean existsByCode(String code);
    
    Page<Department> findByNameContainingOrCodeContaining(String name, String code, Pageable pageable);
}