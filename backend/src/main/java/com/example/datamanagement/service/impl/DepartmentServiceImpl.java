package com.example.datamanagement.service.impl;

import com.example.datamanagement.exception.ResourceNotFoundException;
import com.example.datamanagement.model.Department;
import com.example.datamanagement.repository.DepartmentRepository;
import com.example.datamanagement.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;

    @Override
    @Cacheable(value = "departments")
    public Page<Department> getAllDepartments(Pageable pageable) {
        log.info("获取所有部门信息，分页参数：{}", pageable);
        return departmentRepository.findAll(pageable);
    }

    @Override
    public Page<Department> searchDepartments(String keyword, Pageable pageable) {
        log.info("搜索部门，关键词：{}，分页参数：{}", keyword, pageable);
        return departmentRepository.findByNameContainingOrCodeContaining(keyword, keyword, pageable);
    }

    @Override
    @Cacheable(value = "department", key = "#id")
    public Department getDepartmentById(Long id) {
        log.info("根据ID获取部门信息：{}", id);
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("部门不存在，ID: " + id));
    }

    @Override
    @Cacheable(value = "department", key = "#code")
    public Department getDepartmentByCode(String code) {
        log.info("根据编码获取部门信息：{}", code);
        return departmentRepository.findByCode(code)
                .orElseThrow(() -> new ResourceNotFoundException("部门不存在，编码: " + code));
    }

    @Override
    @Transactional
    @CacheEvict(value = {"departments", "department"}, allEntries = true)
    public Department createDepartment(Department department) {
        log.info("创建新部门：{}", department);
        if (isDepartmentCodeExists(department.getCode())) {
            throw new IllegalArgumentException("部门编码已存在：" + department.getCode());
        }
        return departmentRepository.save(department);
    }

    @Override
    @Transactional
    @CacheEvict(value = {"departments", "department"}, allEntries = true)
    public Department updateDepartment(Long id, Department departmentDetails) {
        log.info("更新部门信息，ID：{}，详情：{}", id, departmentDetails);
        Department department = getDepartmentById(id);
        
        // 如果编码发生变化，检查新编码是否已存在
        if (!department.getCode().equals(departmentDetails.getCode()) && 
            isDepartmentCodeExists(departmentDetails.getCode())) {
            throw new IllegalArgumentException("部门编码已存在：" + departmentDetails.getCode());
        }
        
        department.setName(departmentDetails.getName());
        department.setCode(departmentDetails.getCode());
        department.setDescription(departmentDetails.getDescription());
        
        return departmentRepository.save(department);
    }

    @Override
    @Transactional
    @CacheEvict(value = {"departments", "department"}, allEntries = true)
    public void deleteDepartment(Long id) {
        log.info("删除部门，ID：{}", id);
        Department department = getDepartmentById(id);
        departmentRepository.delete(department);
    }

    @Override
    public boolean isDepartmentCodeExists(String code) {
        return departmentRepository.existsByCode(code);
    }
}