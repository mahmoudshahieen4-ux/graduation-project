# Medical Diagnosis System - Intelligent AI-Powered Healthcare Platform

> **نظام التشخيص الطبي الذكي - منصة رعاية صحية مدعومة بالذكاء الاصطناعي**

A production-ready medical diagnosis system using Google Gemini AI for preliminary scan analysis, with comprehensive security, real-time doctor-patient communication, and full GDPR/HIPAA compliance.

[![Security](https://img.shields.io/badge/security-hardened-brightgreen)](#-security-features-phase-1---complete)
[![GDPR](https://img.shields.io/badge/GDPR-compliant-blue)](docs/AUDIT_EVENTS.md)
[![HIPAA](https://img.shields.io/badge/HIPAA-ready-blue)](docs/AUDIT_EVENTS.md)

---

## 🌟 Features

### For Patients

- 📤 **Upload Medical Scans**: X-Ray, CT, MRI, Lab results
- 🤖 **AI Preliminary Analysis**: Instant analysis via Google Gemini 2.0
- 👨‍⚕️ **Doctor Review**: Professional medical review and approval
- 💬 **Real-Time Chat**: Direct communication with assigned doctors
- 📞 **Video/Audio Calls**: WebRTC-based telemedicine
- 🔔 **Notifications**: Real-time updates on scan results and reviews
- 📊 **Health Dashboard**: Track all scans and diagnoses

### For Doctors

- 🔍 **Scan Review Queue**: Review AI-generated diagnoses
- ✅ **Approval Workflow**: Approve, reject, or request more information
- 📝 **Diagnosis Editing**: Modify and enhance AI analysis
- 👥 **Patient Management**: Track assigned patients
- 💬 **Secure Messaging**: HIPAA-compliant patient communication
- 📊 **Statistics Dashboard**: Monitor workload and performance

### For Administrators

- 👨‍⚕️ **Doctor Verification**: Review credentials and approve doctors
- 📋 **System Monitoring**: Audit logs and security events
- 🔒 **Access Control**: Manage user roles and permissions
- 📊 **Platform Statistics**: System-wide analytics

---

## 🏗️ Architecture

### Technology Stack

**Backend:**

- Node.js + Express.js
- TypeScript
- Socket.IO (real-time communication)
- MongoDB (optional, with JSON fallback)
- Google Gemini AI API
- bcrypt (password hashing)
- jose (JWT handling)

**Frontend:**

- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Socket.IO Client
- WebRTC (video/audio calls)

**Security:**

- Helmet (security headers)
- CORS whitelist
- express-rate-limit (DDoS protection)
- httpOnly cookies (XSS/CSRF protection)
- Zod (input validation)

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (React + Vite)                    │
│  - Patient Dashboard  - Doctor Dashboard  - Admin Panel      │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTPS + WebSocket
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   Express.js Server                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Security Layer (Helmet, CORS, Rate Limiting)          │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Authentication (JWT + httpOnly Cookies)               │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  REST API + Socket.IO                                  │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────┬───────────────────────────┬──────────────────────┘
           │                           │
           ▼                           ▼
┌──────────────────────┐    ┌─────────────────────────┐
│  MongoDB (Optional)  │    │  Google Gemini AI API   │
│  User, Scan, Review  │    │  Image Analysis         │
│  Notification, Audit │    │  Diagnosis Generation   │
└──────────────────────┘    └─────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or pnpm
- MongoDB (optional for development)
- Google Gemini API Key

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/mahmoudshahieen4-ux/graduation-project.git
   cd graduation-project
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set:
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `JWT_SECRET`: Strong random secret (32+ characters)
   - `MONGODB_URI`: (optional) MongoDB connection string
   - Other configuration as needed

4. **Run development server**

   ```bash
   npm run dev
   ```

   Server will start on `http://localhost:5000`

5. **Access the application**
   - Open browser to `http://localhost:5173` (Vite dev server)
   - Use demo accounts (development only):
     - Doctor: `doctor@medical.ai` / `123456`
     - Patient: `patient@medical.ai` / `123456`
     - Admin: `admin@medical.ai` / `123456`

### Production Build

```bash
npm run build
NODE_ENV=production node dist/server.cjs
```

---

## 🔒 Security Features (Phase 1 - Complete)

### Authentication & Authorization

- ✅ JWT tokens in httpOnly cookies (XSS protection)
- ✅ Refresh token rotation (replay attack prevention)
- ✅ Login lockout (5 attempts / 15 minutes)
- ✅ Password hashing (bcrypt 12 rounds)
- ✅ Automatic password rehashing on login

### Network Security

- ✅ Helmet with strict CSP headers
- ✅ CORS whitelist validation
- ✅ Multi-level rate limiting (login, API, uploads)
- ✅ Body size limits (10mb general, 25mb uploads)

### Data Protection

- ✅ IDOR protection (ownership checks)
- ✅ Zod schema validation
- ✅ Consent management (GDPR/HIPAA)
- ✅ Audit logging (all sensitive operations)

### Real-Time Security

- ✅ Socket.IO authentication
- ✅ WebRTC schema validation (SDP, ICE)
- ✅ Per-socket rate limiting
- ✅ Room access control

### Compliance

- ✅ GDPR Article 7 (consent)
- ✅ HIPAA authorization (PHI disclosure)
- ✅ Comprehensive audit trail
- ✅ Privacy policy versioning

**See [Production Plan](PRODUCTION_PLAN.md) for security implementation details.**

---

## 📚 Documentation

### Core Documentation

- [Production Plan](PRODUCTION_PLAN.md) - Complete development roadmap and progress
- [Architecture Overview](docs/ARCHITECTURE.md) - System design and API routes
- [Audit Events](docs/AUDIT_EVENTS.md) - Security event logging

### Configuration

- `.env.example` - Environment variable reference
- Production deployment checklist in Phase 1 Summary

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test tests/api-authorization.test.ts

# Type checking
npm run typecheck

# Linting
npm run lint
```

**Current Test Coverage:**

- Authentication tests
- Authorization tests
- Password policy tests
- Security headers tests
- Demo mode tests

---

## 📊 Project Status

### ✅ Phase 1: Security (COMPLETE - 11/11 steps)

All security hardening completed and production-ready.

### 🔄 Phase 2: Data & Storage (In Planning)

- Database setup (PostgreSQL/Prisma recommended)
- Data access layer migration
- Object storage for files (S3/MinIO)
- Pagination and filtering

### 📋 Phase 3: Clinical Workflow (Planned)

- Diagnosis review workflow
- Approval mechanism
- Multi-reviewer consensus

### 📋 Phase 4: Testing & Quality (Planned)

- Unit tests
- E2E tests
- Performance optimization
- Accessibility (WCAG)

### 📋 Phase 5: Deployment (Planned)

- Docker containers
- CI/CD pipeline
- Monitoring & observability
- Production infrastructure

---

## 🤝 Contributing

This is a graduation project. Contributions are welcome!

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- TypeScript strict mode
- ESLint + Prettier formatting
- Zod for all input validation
- Comprehensive error handling
- Security-first approach

---

## 📄 License

This project is part of a graduation project. All rights reserved.

---

## 👥 Team

**Project Lead & Developer**: [Your Name]
**Institution**: [Your University]
**Year**: 2025

---

## 🙏 Acknowledgments

- Google Gemini AI for medical image analysis
- Socket.IO for real-time communication
- Express.js community
- React community
- All open-source contributors

---

## 📞 Support

For issues and questions:

- 📧 Email: [your-email]
- 🐛 Issues: [GitHub Issues](https://github.com/mahmoudshahieen4-ux/graduation-project/issues)

---

## 🔐 Security

Found a security vulnerability? Please email [your-email] instead of using the issue tracker.

---

**Made with ❤️ for better healthcare through technology**
