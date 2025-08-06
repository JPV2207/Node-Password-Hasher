# Node-Password-Hasher


A simple Node.js module for **secure password hashing and verification** using the built-in `crypto` module and PBKDF2.

Perfect as a lightweight utility or as a base for learning cryptographic best practices in Node.js.

---

## 🚀 Features

- Hashes passwords securely using `PBKDF2 + SHA-512`
- Generates and uses random cryptographic salts
- Verifies passwords safely with constant-time comparison
- No external dependencies – uses **pure Node.js**

---

## 📦 Installation

Since this isn't published to npm yet, clone or download the repo:

```bash
git clone https://github.com/your-username/secure-password-hasher.git
cd secure-password-hasher
````

---

## 🛠️ Usage

```js
const crypto = require("node:crypto");
const { hashPassword, verifyPassword } = require("./index");

const password = "mySecurePassword123";

// Generate a random salt (16 bytes = 32 hex characters)
const salt = crypto.randomBytes(16).toString("hex");

// Hash the password
const hashedPassword = hashPassword(password, salt);
console.log("Hashed Password:", hashedPassword);

// Verify the password
const isCorrect = verifyPassword("mySecurePassword123", hashedPassword, salt);
console.log("Is Password Correct?", isCorrect);  // true
```

---

## 🧠 How It Works

### 🔑 `hashPassword(password, salt)`

* Uses `pbkdf2Sync` with:

  * 100,000 iterations
  * 64-byte key length
  * `sha512` hashing algorithm
* Returns a hex string for storage

### 🔍 `verifyPassword(password, hashedPassword, salt)`

* Recomputes the hash with the given password + salt
* Uses `crypto.timingSafeEqual()` for **constant-time comparison**

---

## 📁 File Structure

```
secure-password-hasher/
├── index.js         # Core logic: hash & verify
└── package.json     # Module metadata
```

---

## 📄 License

MIT – free to use, share, or modify.

---

## ✨ Author

Made with ❤️ by [Jay Prakash Valecha](https://github.com/JPV2207)
