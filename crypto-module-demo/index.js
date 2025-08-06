// Import Node.js's built-in 'crypto' module for cryptographic operations
const crypto = require("node:crypto");

/**
 * Hashes a password using PBKDF2 (Password-Based Key Derivation Function 2) with a salt.
 * @param {string} password - The plain-text password to hash.
 * @param {string} salt - A random string used to ensure uniqueness and security.
 * @returns {string} - The hashed password in hexadecimal format.
 */
function hashPassword(password, salt) {
  // Use PBKDF2 to securely hash the password:
  // - password: The plain-text password to hash.
  // - salt: Random data to prevent rainbow table attacks.
  // - 100000: Number of iterations (higher = more secure but slower).
  // - 64: Desired key length in bytes (output hash size).
  // - 'sha512': The hashing algorithm used.
  const hashedPassword = crypto.pbkdf2Sync(
    password,
    salt,
    100000,
    64,
    "sha512"
  );

  // Convert the binary hash result into a readable hexadecimal string.
  return hashedPassword.toString("hex");
}

/**
 * Verifies if a provided password matches the stored hashed password.
 * @param {string} password - The plain-text password to verify.
 * @param {string} hashedPassword - The stored hashed password (hexadecimal).
 * @param {string} salt - The salt used when originally hashing the password.
 * @returns {boolean} - True if the password matches, false otherwise.
 */
function verifyPassword(password, hashedPassword, salt) {
  // Recompute the hash using the same salt and parameters.
  const hashedProvidedPassword = crypto
    .pbkdf2Sync(password, salt, 100000, 64, "sha512")
    .toString("hex"); // Convert to hex for comparison.

  // Securely compare the two hashes to prevent timing attacks.
  // - Buffer.from() converts the hex strings into binary data (Buffer objects).
  // - crypto.timingSafeEqual() ensures the comparison takes constant time.
  return crypto.timingSafeEqual(
    Buffer.from(hashedProvidedPassword),
    Buffer.from(hashedPassword)
  );
}

// === EXAMPLE USAGE ===
// A sample plain-text password to hash.
const password = "mySecurePassword123";

// Generate a cryptographically secure random salt (16 bytes = 32 hex characters).
// - The salt ensures that even identical passwords produce different hashes.
const salt = crypto.randomBytes(16).toString("hex");

// Hash the password for secure storage.
const hashedPassword = hashPassword(password, salt);
console.log("Hashed Password:", hashedPassword); // e.g., "a1b2c3d4..."

// Verify if an input password matches the stored hash.
const isPasswordCorrect = verifyPassword(
  "mySecurePassword123",
  hashedPassword,
  salt
);
console.log("Is Password Correct:", isPasswordCorrect); // true (if password matches)
