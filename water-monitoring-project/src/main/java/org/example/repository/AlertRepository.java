package org.example.repository;

import org.example.model.Alert;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AlertRepository extends MongoRepository<Alert, String> {
    ;
    Alert findByAlertId(String alertId);
}