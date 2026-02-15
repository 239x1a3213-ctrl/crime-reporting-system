package com.crime.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.crime.model.CrimeReport;
import com.crime.repository.CrimeReportRepository;

@Service
public class CrimeReportService {
    @Autowired
     private CrimeReportRepository repo;

    public CrimeReport saveReport(CrimeReport report) {
        report.equals(report);
        return repo.save(report);
    }

    public List<CrimeReport> getAllReports() {
        return repo.findAll();
    }
    
}
