# Production Deployment Checklist

## Pre-Deployment Security Review

### Environment Variables
- [ ] `JWT_SECRET` - Strong random string (min 32 chars, use `openssl rand -base64 32`)
- [ ] `MONGODB_URI` - Production MongoDB Atlas connection string
- [ ] `GEMINI_API_KEY` - Valid Google AI API key with quota
- [ ] `ALLOWED_ORIGINS` - Comma-separated production URLs only (no wildcards)
- [ ] `NODE_ENV=production` - Set explicitly
- [ ] `VITE_API_BASE` - Production API URL (client build)
- [ ] Remove all `unsplash.com` references or add to CSP if still needed

### Database
- [ ] MongoDB Atlas IP whitelist configured
- [ ] Database user with least-privilege access
- [ ] Indexes created: `users.email`, `scans.patientId`, `notifications.recipientId`, `auditLogs.createdAt`
- [ ] Backup strategy configured
- [ ] Connection pooling settings reviewed

### Security Headers
- [ ] Helmet enabled with CSP
- [ ] CORS whitelist configured (no `*`)
- [ ] `trust proxy` set if behind load balancer
- [ ] HTTPS enforced (redirect HTTP to HTTPS)
- [ ] HSTS header enabled

### Rate Limiting
- [ ] Login endpoint: 10 attempts/15min per IP
- [ ] Register endpoint: 5 attempts/hour per IP
- [ ] Diagnose endpoint: 10 requests/hour per user
- [ ] Chat endpoint: 60 messages/hour per user
- [ ] Socket.IO: maxHttpBufferSize 1MB

### File Uploads
- [ ] Magic bytes validation enabled
- [ ] Size limits enforced: Images 10MB, Docs 8MB, Audio 15MB
- [ ] MIME type validation active
- [ ] Consider moving to S3/GridFS for production scale

### Authentication & Authorization
- [ ] JWT expiry: 60 minutes (review for production needs)
- [ ] Password minimum: 10 characters
- [ ] Email normalization: trim + lowercase
- [ ] Token transmission: same-origin only
- [ ] Session invalidation on password change tested

### WebRTC
- [ ] TURN server configured (not just STUN)
- [ ] ICE credentials rotated regularly
- [ ] `/api/rtc-config` endpoint protected
- [ ] Test calls across different networks (4G ↔ Wi-Fi)

### Error Handling
- [ ] Global error handler registered (last middleware)
- [ ] `unhandledRejection` handler configured
- [ ] `uncaughtException` handler configured
- [ ] Error logging service configured (optional: Sentry, LogRocket)
- [ ] Stack traces hidden in production responses

### Monitoring & Logging
- [ ] Health check endpoint: `GET /api/health`
- [ ] Audit log retention policy defined
- [ ] Performance monitoring setup (optional: New Relic, DataDog)
- [ ] Alert thresholds configured
- [ ] Log aggregation service (optional: CloudWatch, Papertrail)

---

## Build & Deploy

### Client Build
```bash
npm run build
# Output: dist/
# Ensure VITE_API_BASE points to production API
```

### Server Build
```bash
npm run build:server
# Or use tsx in production with --no-warnings flag
# Recommended: Compile TypeScript to JavaScript for production
```

### Docker (Optional)
```bash
docker build -t medical-diagnosis-app .
docker run -p 5000:5000 --env-file .env.production medical-diagnosis-app
```

### Deployment Platforms

#### Recommended: Single Render service
- Deploy the client and Express API in one service so requests, cookies, and Socket.IO use the same origin
- WebSocket support required
- Leave `VITE_API_BASE` unset and set `ALLOWED_ORIGINS` to the Render service URL
- Set `COOKIE_SAME_SITE=lax`
- Configure health checks

#### Optional, not recommended: Split (Vercel + Render)
- **Client:** Vercel (static)
  - Set `VITE_API_BASE` to API URL
  - Configure rewrites for SPA routing
- **Server:** Render/Railway (Node.js)
  - Set `ALLOWED_ORIGINS` to include Vercel domain
  - WebSocket support required
- Separate sites make authentication cookies cross-site; Safari may block them and Firefox may restrict them.

---

## Post-Deployment Verification

### Functional Tests
- [ ] User registration works
- [ ] Login works with correct credentials
- [ ] Login blocked after rate limit
- [ ] File upload (scan image) works
- [ ] AI diagnosis returns results
- [ ] Chat messages send/receive
- [ ] WebRTC call establishes
- [ ] Notifications appear
- [ ] Admin can view verification requests
- [ ] Audit logs record actions

### Security Tests
- [ ] HTTPS enforced (HTTP redirects)
- [ ] CORS blocks unauthorized origins
- [ ] Rate limiting triggers after threshold
- [ ] Invalid file types rejected
- [ ] Oversized files rejected
- [ ] SQL/NoSQL injection attempts fail
- [ ] XSS attempts blocked by CSP
- [ ] JWT expires after 60 minutes
- [ ] Invalid JWT rejected

### Performance Tests
- [ ] Page load < 3 seconds (3G)
- [ ] API response < 500ms (non-AI)
- [ ] AI diagnosis < 10 seconds
- [ ] WebSocket latency < 100ms
- [ ] Lighthouse Performance ≥ 85 (mobile)

### Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest - test WebRTC especially)
- [ ] Mobile browsers (Chrome, Safari)

---

## Rollback Plan

### If Critical Issue Found
1. **Immediate:** Revert to previous deployment
2. **Fix:** Address issue in development
3. **Test:** Full QA cycle
4. **Deploy:** Follow checklist again

### Database Migrations
- [ ] Backup before migration
- [ ] Test migration on staging data
- [ ] Document rollback procedure
- [ ] Keep old schema compatible for 1 version

---

## Compliance & Legal

### Medical Data (HIPAA/GDPR considerations)
- [ ] Privacy policy reviewed and published
- [ ] Terms of service published
- [ ] User consent mechanism for data processing
- [ ] Data retention policy defined
- [ ] Data deletion mechanism implemented
- [ ] Admin access audit trail active
- [ ] Encryption at rest (MongoDB encrypted cluster)
- [ ] Encryption in transit (HTTPS/WSS)

### Disclaimers
- [ ] "AI diagnosis is preliminary, not medical advice" displayed prominently
- [ ] "Consult licensed physician" notice on every diagnosis result
- [ ] Platform limitations documented
- [ ] Emergency contact information provided

---

## Maintenance

### Regular Tasks
- **Daily:** Monitor error logs, check health endpoint
- **Weekly:** Review audit logs, check rate limit metrics
- **Monthly:** Update dependencies (`npm audit`, `npm outdated`)
- **Quarterly:** Security audit, penetration testing

### Dependency Updates
```bash
# Check for vulnerabilities
npm audit

# Check for outdated packages
npm outdated

# Update with caution (test thoroughly)
npm update

# Major version updates (review breaking changes)
npm install package@latest
```

### Database Maintenance
- [ ] Regular backups (automated)
- [ ] Index optimization
- [ ] Query performance monitoring
- [ ] Stale data cleanup policy

---

## Emergency Contacts

### Key Personnel
- **Technical Lead:** [Name, Email, Phone]
- **DevOps:** [Name, Email, Phone]
- **Security Contact:** [Name, Email]

### Service Providers
- **Hosting:** [Provider, Account, Support URL]
- **Database:** [MongoDB Atlas, Cluster ID]
- **Domain/DNS:** [Registrar, Account]
- **API Keys:** [Google AI Console Link]

---

## Sign-Off

Deployment to production approved by:

- [ ] **Technical Lead:** _______________ Date: ___________
- [ ] **QA Lead:** _______________ Date: ___________
- [ ] **Security Review:** _______________ Date: ___________
- [ ] **Project Owner:** _______________ Date: ___________

---

**Version:** 1.0.0  
**Last Updated:** 2025-01-XX  
**Next Review:** [Set date for next security audit]
