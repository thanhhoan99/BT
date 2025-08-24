package com.example.movie.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PaginatedEmployeeRes {
    private List<EmployeeResponseDto> employees;
    private int pageNumber;
    private int pageSize;
    private int totalPages;
    private Long totalRecords;
    private boolean hasNext;
    private boolean hasPrevious;

}
