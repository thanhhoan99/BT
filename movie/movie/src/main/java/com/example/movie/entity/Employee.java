package com.example.movie.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name="employees")
@NoArgsConstructor
@Data
@AllArgsConstructor
@Builder
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String  fullName;
    private String  email;
    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    private String phoneNumber;
    private Boolean active;
    private String hashedPassword;

    private LocalDate createAt;
    private LocalDate updateAt;

    @PrePersist
    protected void onCreate(){
        this.createAt = LocalDate.now();

    }
    @PreUpdate
    protected void onUpdate(){
        this.updateAt = LocalDate.now();
    }

}
