# Sarkari Portal Security & Anti-Hacking System (सुरक्षा प्रणाली)

Yeh portal multi-layered cyber security protection ke saath equipped hai:

---

### 1. 🛡️ SHA-256 Cryptographic Password Hashing (No Plaintext)
- Aapka password kabhi bhi plain text me store nahi hota.
- Web Crypto API se **SHA-256 + Salted Hash** use hota hai.
- Agar koi website ke code ya network inspect kare, toh use sirf encrypted hash dikhega. Hash ko reverse engineer karke password nikalna mathematically impossible hai.

### 2. 🚫 Brute-Force Attack Lockout (5 Attempts Limit)
- Agar koi hacker ya script baar-baar galat password try karegi:
  - **5 Galat Attempts ke baad** portal turant **10 Minutes ke liye completely lock** ho jayega.
  - Gateway freeze ho jayega aur koi login accept nahi karega.

### 3. 👁️ Anti-Theft & Anti-Inspection Guard
- **Right-Click (Inspect Element) Disabled**: Visitors right-click karke code copy nahi kar sakte.
- **DevTools Shortcuts Blocked**: `F12`, `Ctrl + Shift + I`, `Ctrl + Shift + J`, aur `Ctrl + U` (View Source) block kar diye gaye hain.
- **Console Security Firewall Alert**: DevTools kholne ki koshish karne par cyber security alert log ho jata hai.

### 4. 🥷 100% Invisible Stealth Trigger
- Normal visitors ke liye koi "Admin", "Owner" ya "Login" button dikhta hi nahi hai.
- Sirf aapko pata hai ki **Logo par 3 baar click karne** ya **`Ctrl + Shift + A`** dabane par secret gateway khulta hai.

### 5. 🧼 Input Sanitization (XSS & Injection Protection)
- Naye notifications add karte waqt sabhi inputs ko sanitize kiya jata hai taaki koi malicious JavaScript code inject na kar sake.

### 6. ☁️ Vercel Edge Cloud Security
- **Global SSL/TLS (HTTPS)**: 256-bit automated encryption.
- **DDoS Mitigation**: Vercel ke global edge networks DDoS aur bot attacks ko automatic block karte hain.
- **Security Headers**: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `X-XSS-Protection: 1`.
