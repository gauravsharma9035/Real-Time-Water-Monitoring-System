package org.example.service;

import org.example.model.Alert;
import org.example.model.Complaint;
import org.example.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;



@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private AlertService alertService;

    public Complaint saveComplaint(Complaint complaint) {

        Complaint saved = complaintRepository.save(complaint);

        if ("HIGH".equalsIgnoreCase(complaint.getSeverity())
                || "CRITICAL".equalsIgnoreCase(complaint.getSeverity())) {

            Alert alert = new Alert();

            alert.setAlertId("A" + complaint.getComplaintId());
            alert.setLocation(complaint.getLocation());
            alert.setAlertType(complaint.getIssueType()); // maps to alert_type
            alert.setMessage(complaint.getDescription());  // maps to message
            alert.setSeverity(complaint.getSeverity());
            alert.setStatus("active");
            alert.setTimestamp(complaint.getTimestamp());

            alertService.createAlert(alert);
        }

        return saved;
    }

    public void resolveComplaint(String complaintId) {

        Complaint complaint = complaintRepository.findByComplaintId(complaintId);

        if (complaint != null) {
            complaint.setStatus("RESOLVED");
            complaintRepository.save(complaint);

            // update alert via service (NOT repository)
            alertService.markAlertResolved("A" + complaintId);
        }
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
}