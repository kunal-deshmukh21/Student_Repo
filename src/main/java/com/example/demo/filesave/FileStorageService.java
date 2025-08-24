package com.example.demo.filesave;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileStorageService {

    @Value("${file.upload.base-path}")
    private String baseDir;

    public String saveFile(MultipartFile file, String subFolder) throws IOException {
        // Build the upload path safely
        Path uploadPath = Paths.get(baseDir, subFolder);

        // Debug logs
        System.out.println("BaseDir: " + baseDir);
        System.out.println("UploadPath: " + uploadPath.toAbsolutePath());

        // Create directory if it doesn’t exist
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
            System.out.println("Created directory: " + uploadPath.toAbsolutePath());
        }

        // Generate unique filename
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(fileName);

        // Save file (overwrite if already exists)
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        System.out.println("Saved file: " + filePath.toAbsolutePath());

        // Return only relative path (subFolder + fileName)
        return subFolder + "/" + fileName;
    }
}
