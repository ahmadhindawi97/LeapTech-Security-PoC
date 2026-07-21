# LeapTech-Security-PoC
Proof of Concept (PoC) demonstrating Multi-Tenant Security Isolation, STRIDE Threat Model for Payment Gateways, and DevSecOps Automation Pipelines.
# 🛡️ Leap Tech - Security Proof of Concept (PoC)

This repository demonstrates practical cybersecurity architecture, cloud security practices, and threat modeling designed for **Leap Tech's** core products and SaaS infrastructure.

---

## 1. 🏢 Multi-Tenant Data Isolation (OMNI Architecture)
* **Problem:** Ensuring strict data isolation between multiple client organizations hosted on a single platform.
* **Solution:** Implemented JWT-based middleware in Express.js that validates digital signatures and enforces tenant-level access boundaries to prevent cross-tenant data leaks.
* **Code:** See `server.js` for full implementation.

---

## 2. 💳 Payment Gateway Threat Model (Leap Pay)
Comprehensive STRIDE threat assessment focusing on PCI-DSS compliance and financial data security:

| Threat Category | Potential Risk in Leap Pay | Security Control / Mitigation |
| :--- | :--- | :--- |
| **Spoofing** | Fake merchant or malicious actor impersonating API | Mutual TLS (mTLS) & API Key HMAC-SHA256 signatures |
| **Tampering** | Modifying transaction amount mid-flight | Digital signatures on payload (POST verification) |
| **Repudiation** | Merchant denying transaction initiation | Cryptographically chained immutable audit logs |
| **Information Disclosure** | Interception of Cardholder details | TLS 1.3, End-to-End Encryption, and Tokenization |
| **Denial of Service** | DDoS attack targeting payment API | AWS Shield / WAF Rate Limiting (100 req/min) |
| **Elevation of Privilege** | Merchant account gaining admin rights | Strict RBAC & mandatory Multi-Factor Authentication (MFA) |

---

## 3. ⚙️ DevSecOps Pipeline Automation
An automated GitHub Actions workflow (`.github/workflows/security.yml`) that runs on every code push to:
* Detect hardcoded secret keys (TruffleHog).
* Audit npm dependencies for known vulnerabilities.
* Perform SAST code analysis via CodeQL.

---

## 🔍 External Security & OSINT Recommendations for `leapint.ai`
1. **Email Security:** Upgrade DMARC policy to `p=reject` to completely prevent domain spoofing/phishing.
2. **HTTP Hardening:** Enforce `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`.
3. **Defense Headers:** Implement `X-Frame-Options: DENY` and strong `Content-Security-Policy (CSP)`.
