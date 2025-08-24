package com.example.movie.dto;

import com.example.movie.entity.Gender;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class EmployeeResponseDto {

    private Long id;
    private String  fullName;
    private String  email;
    private LocalDate dateOfBirth;
    private Gender gender;
    private String phoneNumber;
    private Boolean active;

    private LocalDate createAt;
    private LocalDate updateAt;

}
