package com.example.demo.restController;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class FileRestController {

    @Value("${file.upload.base-path}")
    private String baseDir;

    @GetMapping("/getImage")
    public ResponseEntity<byte[]> getImage(@RequestParam("path") String path) throws IOException {
        Path filePath = Paths.get(baseDir, path).normalize();

        if (!Files.exists(filePath)) {
            return ResponseEntity.notFound().build();
        }

        byte[] imageBytes = Files.readAllBytes(filePath);

        // detect mime type
        String contentType = Files.probeContentType(filePath);

        return ResponseEntity.ok()
                .header("Content-Type", contentType != null ? contentType : "image/jpeg")
                .body(imageBytes);
    }
}
