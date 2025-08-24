package com.example.demo.encryptClass;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

public class AESUtil {

    private static final String SECRET_KEY = "1234567890123456"; // 16 chars

    private static byte[] decryptBytes(byte[] cipherBytes, byte[] ivBytes) throws Exception {
        SecretKeySpec keySpec = new SecretKeySpec(SECRET_KEY.getBytes(StandardCharsets.UTF_8), "AES");
        IvParameterSpec ivSpec = new IvParameterSpec(ivBytes);
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        cipher.init(Cipher.DECRYPT_MODE, keySpec, ivSpec);
        return cipher.doFinal(cipherBytes);
    }

    private static String decryptSegment(String ivColonCipherBase64) throws Exception {
        String[] parts = ivColonCipherBase64.split(":");
        if (parts.length != 2) {
            throw new IllegalArgumentException("Invalid iv:ciphertext format");
        }
        byte[] iv = Base64.getDecoder().decode(parts[0]);
        byte[] cipher = Base64.getDecoder().decode(parts[1]);
        return new String(decryptBytes(cipher, iv), StandardCharsets.UTF_8);
    }

    /**
     * Decrypts the whole payload JSON string that looks like:
     * {"data":"<iv:ciphertext>","image":"<iv:ciphertext>"}
     * Returns a map where:
     * map.get("data") -> decrypted student JSON (plain text)
     * map.get("image") -> decrypted Base64 image (data URL or raw base64), if
     * present
     */
    public static Map<String, String> decryptBoth(String payloadJson) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        Map<String, String> in = mapper.readValue(payloadJson, new TypeReference<Map<String, String>>() {
        });
        Map<String, String> out = new HashMap<>();

        // decrypt student data (required)
        String decryptedData = decryptSegment(in.get("data"));
        out.put("data", decryptedData);

        // decrypt image (optional)
        if (in.containsKey("image") && in.get("image") != null && !in.get("image").isEmpty()) {
            String decryptedImage = decryptSegment(in.get("image"));
            out.put("image", decryptedImage); // this will be the Base64 string (often a data URL)
        }

        return out;
    }

    public static String encrypt(String data) throws Exception {
        SecretKeySpec secretKey = new SecretKeySpec(SECRET_KEY.getBytes(), "AES");
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(Cipher.ENCRYPT_MODE, secretKey);
        return Base64.getEncoder().encodeToString(cipher.doFinal(data.getBytes()));
    }

    public static String decrypt(String encrypted) throws Exception {
        SecretKeySpec secretKey = new SecretKeySpec(SECRET_KEY.getBytes(), "AES");
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(Cipher.DECRYPT_MODE, secretKey);
        return new String(cipher.doFinal(Base64.getDecoder().decode(encrypted)));
    }

}
