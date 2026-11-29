const jwt = require("jsonwebtoken");

const REJECTED_SECRETS = new Set([
  "default-secret",
  "secret",
  "change-me",
  "your-secret-key",
  "my_jwt_secret",
  "development-medical-ai-secret-change-in-production"
]);

function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || Buffer.byteLength(secret, "utf8") < 32 || REJECTED_SECRETS.has(secret.toLowerCase())) {
    return null;
  }
  return secret;
}

exports.auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Access denied. No token provided." });
    }
    const secret = getJwtSecret();
    if (!secret) return res.status(503).json({ error: "Authentication is not configured securely." });
    const decoded = jwt.verify(token, secret);
    req.userId = decoded.id;
    req.role = decoded.role;
    next();
  } catch (error) {
    res.status(400).json({ error: "Invalid token." });
  }
};

exports.authPatient = (req, res, next) => {
  if (req.role !== "patient") {
    return res.status(403).json({ error: "Access denied. Patient role required." });
  }
  next();
};

exports.authDoctor = (req, res, next) => {
  if (req.role !== "doctor") {
    return res.status(403).json({ error: "Access denied. Doctor role required." });
  }
  next();
};

exports.authReceiverDoctor = (req, res, next) => {
  if (req.role !== "doctor") {
    return res.status(403).json({ error: "Access denied. Doctor role required for referral operations." });
  }
  next();
};

exports.authAdmin = (req, res, next) => {
  if (req.role !== "admin") {
    return res.status(403).json({ error: "Access denied. Admin role required." });
  }
  next();
};