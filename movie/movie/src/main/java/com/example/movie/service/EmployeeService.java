package com.example.movie.service;

import com.example.movie.dto.EmployeeRequestDto;
import com.example.movie.dto.EmployeeResponseDto;
import com.example.movie.dto.PaginatedEmployeeRes;
import com.example.movie.entity.Employee;
import com.example.movie.repository.EmployeeRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository employeeRepository;
    private final BCryptPasswordEncoder bCryptPasswordEncoder =new  BCryptPasswordEncoder();

    private EmployeeResponseDto mapDto(Employee employee) {
        return EmployeeResponseDto.builder()
                .id(employee.getId())
                .fullName(employee.getFullName())
                .email(employee.getEmail())
                .phoneNumber(employee.getPhoneNumber())
                .active(employee.getActive())
                .gender(employee.getGender())
                .dateOfBirth(employee.getDateOfBirth())
                .createAt(employee.getCreateAt())
                .build();
    }

    public List<EmployeeResponseDto> getAll(){
        return employeeRepository.findAll().stream().map(this::mapDto).collect(Collectors.toList());
    }

    public PaginatedEmployeeRes getAllByPageEmployee(int page,int size){
        Pageable pageable = PageRequest.of(page,size);
        Page<Employee> employees = employeeRepository.findAll(pageable);

        List<EmployeeResponseDto> employeeResponseDto = employees.getContent().stream().map(this::mapDto).toList();

        return PaginatedEmployeeRes.builder()
                .employees(employeeResponseDto)
                .pageNumber(employees.getNumber())
                .pageSize(employees.getSize())
                .totalPages(employees.getTotalPages())
                .totalRecords( employees.getTotalElements())
                .hasNext(employees.hasNext())
                .hasPrevious(employees.hasPrevious())
                .build();
    }

    public EmployeeResponseDto createEmployee( EmployeeRequestDto dto) {
        Employee e = Employee.builder()
                .fullName(dto.getFullName())
                .email(dto.getEmail())
                .phoneNumber(dto.getPhoneNumber())
                .gender(dto.getGender())
                .dateOfBirth(dto.getDateOfBirth())
                .hashedPassword(bCryptPasswordEncoder.encode(dto.getPassword()))
                .build();
        return mapDto(employeeRepository.save(e));
    }

    public EmployeeResponseDto updateEmployee(Long id,  EmployeeRequestDto dto) {
        Employee e=employeeRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Employee not found with id: " + id));

        e.setFullName(dto.getFullName());
        e.setEmail(dto.getEmail());
        e.setPhoneNumber(dto.getPhoneNumber());
        e.setGender(dto.getGender());
        e.setDateOfBirth(dto.getDateOfBirth());
        return mapDto(employeeRepository.save(e));
    }

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }
}
