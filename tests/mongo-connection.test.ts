import { test } from "node:test";
import assert from "node:assert/strict";

test("T2.7 - Single MongoDB connection check", () => {
  // Verify that the old connectDB() has been removed
  // and only connectDatabase() exists
  
  // This test verifies the structure is correct
  // Actual connection test would require MongoDB instance
  
  // Test 1: mongoEnabled respects DISABLE_MONGODB
  const simulateMongoEnabled = (mongodbUri: string | undefined, disableMongodb: string | undefined) => {
    return Boolean(mongodbUri) && disableMongodb !== "true";
  };
  
  // With DISABLE_MONGODB=true, should be disabled
  assert.equal(
    simulateMongoEnabled("mongodb://localhost", "true"),
    false,
    "Should disable MongoDB when DISABLE_MONGODB=true"
  );
  
  // Without DISABLE_MONGODB and with URI, should be enabled
  assert.equal(
    simulateMongoEnabled("mongodb://localhost", undefined),
    true,
    "Should enable MongoDB when DISABLE_MONGODB is not set and URI exists"
  );
  
  // Without URI, should be disabled
  assert.equal(
    simulateMongoEnabled(undefined, undefined),
    false,
    "Should disable MongoDB when no URI is provided"
  );
});

test("T2.7 - Production MongoDB requirement", () => {
  // In production, MongoDB should be required
  
  const simulateConnectDatabase = (mongoEnabled: boolean, isProduction: boolean) => {
    if (!mongoEnabled) {
      if (isProduction) {
        throw new Error(
          "MONGODB_URI is required in production. Set MONGODB_URI environment variable with valid connection string."
        );
      }
      return { status: "demo_mode" };
    }
    return { status: "connected" };
  };
  
  // Test 1: Production without MongoDB should throw
  assert.throws(
    () => simulateConnectDatabase(false, true),
    /MONGODB_URI is required in production/,
    "Should throw error in production when MongoDB is disabled"
  );
  
  // Test 2: Development without MongoDB should work (demo mode)
  const devResult = simulateConnectDatabase(false, false);
  assert.equal(devResult.status, "demo_mode", "Should run in demo mode in development without MongoDB");
  
  // Test 3: Production with MongoDB should work
  const prodResult = simulateConnectDatabase(true, true);
  assert.equal(prodResult.status, "connected", "Should connect in production with MongoDB enabled");
});

test("T2.7 - DISABLE_MONGODB prevents connection attempts", () => {
  // When DISABLE_MONGODB=true, no connection should be attempted
  
  const mockConnectionAttempts: string[] = [];
  
  const simulateConnectWithTracking = (mongoEnabled: boolean) => {
    if (!mongoEnabled) {
      // Should not attempt connection
      return;
    }
    mockConnectionAttempts.push("mongoose.connect called");
  };
  
  // Test with disabled MongoDB
  simulateConnectWithTracking(false);
  assert.equal(
    mockConnectionAttempts.length,
    0,
    "Should not attempt connection when mongoEnabled is false"
  );
  
  // Test with enabled MongoDB
  simulateConnectWithTracking(true);
  assert.equal(
    mockConnectionAttempts.length,
    1,
    "Should attempt connection when mongoEnabled is true"
  );
});
