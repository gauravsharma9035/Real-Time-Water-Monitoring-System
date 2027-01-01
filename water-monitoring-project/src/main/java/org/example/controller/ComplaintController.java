package org.example.controller;

import org.example.model.Complaint;
import org.example.service.ComplaintService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    // Get all complaints
    @GetMapping
    public List<Complaint> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    // Add complaint (auto-checks severity → creates alert if needed)
    @PostMapping
    public Complaint addComplaint(@RequestBody Complaint complaint) {
        return complaintService.saveComplaint(complaint);
    }

    // Resolve complaint (removes alert if exists)
    @PutMapping("/resolve/{complaintId}")
    public String resolveComplaint(@PathVariable String complaintId) {
        complaintService.resolveComplaint(complaintId);
        return "Complaint resolved successfully";
    }
}