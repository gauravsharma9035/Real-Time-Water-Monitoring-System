package org.example.repository;
import org.example.model.WaterBody;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface WaterBodyRepository extends MongoRepository<WaterBody, String> {
}