// Global Encryption Utility
const EncryptionUtil = (() => {

    // 1️⃣ Generate random AES key (128-bit)
    function generateAESKey() {
        return CryptoJS.lib.WordArray.random(16).toString(); 
    }

    // 2️⃣ Encrypt plain text with AES
    function encryptAES(plainText, aesKey) {
        return CryptoJS.AES.encrypt(plainText, aesKey).toString();
    }

    // 3️⃣ Decrypt AES text with AES key
    function decryptAES(encryptedText, aesKey) {
        return CryptoJS.AES.decrypt(encryptedText, aesKey).toString(CryptoJS.enc.Utf8);
    }

    // 4️⃣ Encrypt AES key using RSA public key
    function encryptAESKeyWithRSA(aesKey, publicKey) {
        const encrypt = new JSEncrypt();
        encrypt.setPublicKey(publicKey);
        return encrypt.encrypt(aesKey);
    }

    return {
        generateAESKey,
        encryptAES,
        decryptAES,
        encryptAESKeyWithRSA
    };
})();
