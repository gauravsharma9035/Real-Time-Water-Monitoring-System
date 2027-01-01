package org.example.service;

import org.example.model.Alert;
import org.example.repository.AlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {

    @Autowired
    private AlertRepository alertRepository;

    public List<Alert> getAllAlerts() {
        return alertRepository.findAll();
    }

    public void createAlert(Alert alert) {
        alertRepository.save(alert);
    }

    public void markAlertResolved(String alertId) {
        Alert alert = alertRepository.findByAlertId(alertId);

        if (alert != null) {
            alert.setStatus("resolved");
            alertRepository.save(alert);
        }
    }
}