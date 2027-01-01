package org.example;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoDatabase;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class MongoTest {

    @Bean
    CommandLineRunner testMongoConnection(MongoClient mongoClient) {
        return args -> {
            try {
                MongoDatabase database = mongoClient.getDatabase("complaintdb");

                System.out.println("=================================");
                System.out.println("✅ MongoDB Atlas Connected Successfully!");
                System.out.println("📦 Database Name: " + database.getName());
                System.out.println("=================================");

            } catch (Exception e) {
                System.out.println("=================================");
                System.out.println("❌ MongoDB Connection Failed!");
                e.printStackTrace();
                System.out.println("=================================");
            }
        };
    }
}