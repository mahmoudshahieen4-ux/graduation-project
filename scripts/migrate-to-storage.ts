/**
 * Step 2.3: Migration script to move base64 data to object storage
 * 
 * Run with: npx ts-node scripts/migrate-to-storage.ts
 * 
 * This script:
 * 1. Finds all MedicalScans with imageUrl (base64 data)
 * 2. Extracts the base64 data and stores it in object storage
 * 3. Updates the scan document with storageKey, mimeType, and fileSize
 * 4. Removes the base64 imageUrl field
 * 
 * Same process for DoctorVerification documents
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import {
  MedicalScanModel,
  DoctorVerificationModel,
  connectDatabase,
} from "../src/models/index";
import {
  initializeStorage,
  getStorage,
  generateStorageKey,
  getExtensionFromMimeType,
  parseDataUrl,
} from "../src/storage";

dotenv.config();

async function migrateMedicalScans() {
  console.log("🔍 Finding scans with base64 imageUrl...");
  
  // Find scans that have imageUrl but no storageKey
  const scans = await MedicalScanModel.find({
    imageUrl: { $exists: true, $ne: null },
    storageKey: { $exists: false },
  } as any);
  
  console.log(`📊 Found ${scans.length} scans to migrate`);
  
  if (scans.length === 0) {
    console.log("✅ No scans to migrate");
    return;
  }
  
  const storage = getStorage();
  let migrated = 0;
  let failed = 0;
  
  for (const scan of scans) {
    try {
      const imageUrl = (scan as any).imageUrl;
      
      // Skip if it's not a base64 data URL (e.g., external URL)
      if (!imageUrl.startsWith("data:")) {
        console.log(`⏭️  Skipping scan ${scan.id} (external URL)`);
        continue;
      }
      
      // Parse base64 data
      const parsedData = parseDataUrl(imageUrl);
      if (!parsedData) {
        console.error(`❌ Failed to parse data URL for scan ${scan.id}`);
        failed++;
        continue;
      }
      
      const { buffer, mimeType } = parsedData;
      const extension = getExtensionFromMimeType(mimeType);
      const storageKey = generateStorageKey("scans", extension);
      
      // Store in object storage
      await storage.put(storageKey, buffer, mimeType);
      
      // Update scan document
      await (MedicalScanModel as any).updateOne(
        { _id: scan._id },
        {
          $set: {
            storageKey,
            mimeType,
            fileSize: buffer.length,
          },
          $unset: { imageUrl: 1 }, // Remove base64 field
        }
      );
      
      migrated++;
      console.log(`✅ Migrated scan ${scan.id} (${(buffer.length / 1024).toFixed(1)} KB)`);
    } catch (error) {
      console.error(`❌ Failed to migrate scan ${scan.id}:`, error);
      failed++;
    }
  }
  
  console.log(`\n📈 Migration complete: ${migrated} migrated, ${failed} failed`);
}

async function migrateDoctorVerifications() {
  console.log("\n🔍 Finding verifications with base64 documents...");
  
  // Find verifications with documents that have dataUrl but no storageKey
  const verifications = await DoctorVerificationModel.find({
    "documents.dataUrl": { $exists: true, $ne: null },
  } as any);
  
  console.log(`📊 Found ${verifications.length} verifications to check`);
  
  if (verifications.length === 0) {
    console.log("✅ No verifications to migrate");
    return;
  }
  
  const storage = getStorage();
  let totalMigrated = 0;
  let totalFailed = 0;
  
  for (const verification of verifications) {
    const documents = (verification as any).documents || [];
    const updatedDocuments = [];
    let verificationChanged = false;
    
    for (const doc of documents) {
      // Skip if already has storageKey
      if (doc.storageKey) {
        updatedDocuments.push(doc);
        continue;
      }
      
      // Skip if no dataUrl
      if (!doc.dataUrl) {
        updatedDocuments.push(doc);
        continue;
      }
      
      // Skip if it's not a base64 data URL
      if (!doc.dataUrl.startsWith("data:")) {
        console.log(`⏭️  Skipping document ${doc.name} (external URL)`);
        updatedDocuments.push(doc);
        continue;
      }
      
      try {
        // Parse base64 data
        const parsedData = parseDataUrl(doc.dataUrl);
        if (!parsedData) {
          console.error(`❌ Failed to parse data URL for document ${doc.name}`);
          totalFailed++;
          updatedDocuments.push(doc);
          continue;
        }
        
        const { buffer, mimeType } = parsedData;
        const extension = getExtensionFromMimeType(mimeType);
        const storageKey = generateStorageKey("verifications", extension);
        
        // Store in object storage
        await storage.put(storageKey, buffer, mimeType);
        
        // Create updated document without dataUrl
        const updatedDoc = {
          ...doc,
          storageKey,
          fileSize: buffer.length,
        };
        delete updatedDoc.dataUrl;
        
        updatedDocuments.push(updatedDoc);
        verificationChanged = true;
        totalMigrated++;
        
        console.log(`✅ Migrated document ${doc.name} (${(buffer.length / 1024).toFixed(1)} KB)`);
      } catch (error) {
        console.error(`❌ Failed to migrate document ${doc.name}:`, error);
        totalFailed++;
        updatedDocuments.push(doc);
      }
    }
    
    // Update verification if any documents were migrated
    if (verificationChanged) {
      await (DoctorVerificationModel as any).updateOne(
        { _id: verification._id },
        { $set: { documents: updatedDocuments } }
      );
    }
  }
  
  console.log(`\n📈 Document migration complete: ${totalMigrated} migrated, ${totalFailed} failed`);
}

async function main() {
  console.log("🚀 Starting migration to object storage...\n");
  
  try {
    // Initialize storage
    initializeStorage();
    console.log("✅ Storage initialized\n");
    
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGODB_URI or MONGO_URI environment variable is required");
    }
    
    await connectDatabase(
      mongoUri,
      process.env.NODE_ENV === "production",
      process.env.ENABLE_DEMO === "true",
    );
    console.log("✅ Connected to MongoDB\n");
    
    // Migrate scans
    await migrateMedicalScans();
    
    // Migrate verification documents
    await migrateDoctorVerifications();
    
    console.log("\n🎉 Migration completed successfully!");
  } catch (error) {
    console.error("\n💥 Migration failed:", error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("\n👋 Database connection closed");
  }
}

main();
