package com.example.movie.controllers;

import com.example.movie.dto.EmployeeRequestDto;
import com.example.movie.dto.EmployeeResponseDto;
import com.example.movie.dto.PaginatedEmployeeRes;
import com.example.movie.service.EmployeeService;
import com.example.movie.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    @GetMapping
    public ResponseEntity<ApiResponse<PaginatedEmployeeRes>> getAllByPageEmployee(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ){
        return ResponseEntity.ok(ApiResponse.success(employeeService.getAllByPageEmployee(page,size)));
    }

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<EmployeeResponseDto>> createEmployee(@Valid @RequestBody EmployeeRequestDto dto){
        return ResponseEntity.ok(ApiResponse.success(employeeService.createEmployee(dto)));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponseDto>> updateEmployee(@PathVariable  Long id , @Valid @RequestBody EmployeeRequestDto dto){
        return ResponseEntity.ok(ApiResponse.success(employeeService.updateEmployee(id,dto)));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponseDto>> deleteEmployee(@PathVariable  Long id){
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok(ApiResponse.success(null,"delete success"));
    }
}
