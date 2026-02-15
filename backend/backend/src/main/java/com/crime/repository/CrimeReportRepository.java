package com.crime.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.crime.model.CrimeReport;

public interface CrimeReportRepository extends JpaRepository<CrimeReport, Long> {

    
}