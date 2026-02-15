package com.crime.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.crime.model.CrimeReport;
import com.crime.service.CrimeReportService;
@RestController
@RequestMapping("/api/crimes")

public class CrimeController {
    @Autowired
    private CrimeReportService service;

    @PostMapping
    public CrimeReport create(@RequestBody CrimeReport report) {
        return service.saveReport(report);
    }

    @GetMapping
    public List<CrimeReport> getAll() {
        return service.getAllReports();
    }

    
}
