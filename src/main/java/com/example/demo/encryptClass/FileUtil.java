package com.example.demo.encryptClass;

import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.multipart.MultipartFile;

import java.util.Base64;

public class FileUtil {

    /**
     * Accepts a Base64 string (can be a data URL like "data:image/png;base64,AAAA..."
     * or just raw base64). Returns a MultipartFile for saving.
     */
    public static MultipartFile base64ToMultipart(String base64) throws Exception {
        if (base64 == null || base64.isEmpty()) return null;

        String contentType = "image/png";
        String filename = "profile_image.png";
        String base64Data = base64;

        // Handle data URLs
        if (base64.startsWith("data:")) {
            // Example: data:image/jpeg;base64,/9j/4AAQSkZJRg...
            String[] headerSplit = base64.split(",", 2);
            if (headerSplit.length == 2) {
                String header = headerSplit[0]; // "data:image/jpeg;base64"
                base64Data = headerSplit[1];    // pure base64
                // Try to extract MIME from header
                int start = header.indexOf(':');
                int end = header.indexOf(';');
                if (start >= 0 && end > start) {
                    contentType = header.substring(start + 1, end);
                    // adjust filename extension crudely
                    if (contentType.contains("jpeg")) filename = "profile_image.jpg";
                    else if (contentType.contains("jpg")) filename = "profile_image.jpg";
                    else if (contentType.contains("png")) filename = "profile_image.png";
                    else if (contentType.contains("gif")) filename = "profile_image.gif";
                    else if (contentType.contains("webp")) filename = "profile_image.webp";
                }
            }
        }

        byte[] bytes = Base64.getDecoder().decode(base64Data);
        return new MockMultipartFile("profile_image", filename, contentType, bytes);
    }
}
