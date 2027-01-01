package org.example.controller;

import org.example.model.WaterBody;
import org.example.repository.WaterBodyRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/water-bodies")
public class WaterBodyController {

    private final WaterBodyRepository repository;

    public WaterBodyController(WaterBodyRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<WaterBody> getAll() {
        return repository.findAll();
    }
}