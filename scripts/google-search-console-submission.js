#!/usr/bin/env node

/**
 * Google Search Console URL Submission Script
 * 
 * This script submits URLs to Google Search Console for indexing.
 * It uses the Google Indexing API with OAuth 2.0 Service Account authentication.
 * 
 * Prerequisites:
 * 1. Create a Google Cloud Project
 * 2. Enable the "Indexing API"
 * 3. Create a Service Account and download the JSON key file
 * 4. Add the service account email as an owner in Google Search Console
 * 
 * Usage:
 *   node scripts/google-search-console-submission.js
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

// Configuration
const CONFIG = {
  // Your site URL (must be verified in Google Search Console)
  siteUrl: 'https://fixr2026.com',
  
  // Path to your Google Service Account JSON key file
  // Download from: https://console.cloud.google.com/iam-admin/serviceaccounts
  keyFilePath: path.join(__dirname, '../google-service-account.json'),
  
  // URLs to submit for indexing
  urls: [
    'https://fixr2026.com/',
    'https://fixr2026.com/products',
    'https://fixr2026.com/products/1',
    'https://fixr2026.com/products/2',
    'https://fixr2026.com/products/3',
    'https://fixr2026.com/cases',
    'https://fixr2026.com/services',
    'https://fixr2026.com/about',
    'https://fixr2026.com/contact',
  ],
  
  // API endpoint
  apiUrl: 'https://indexing.googleapis.com/v3/urlNotifications:publish',
};

/**
 * Read and parse the service account key file
 */
function readServiceAccountKey() {
  try {
    if (!fs.existsSync(CONFIG.keyFilePath)) {
      console.error(`❌ Error: Service account key file not found at ${CONFIG.keyFilePath}`);
      console.log('\n📋 Setup Instructions:');
      console.log('1. Go to https://console.cloud.google.com/iam-admin/serviceaccounts');
      console.log('2. Create a new service account or select existing one');
      console.log('3. Create and download a JSON key file');
      console.log(`4. Save it as: ${CONFIG.keyFilePath}`);
      console.log('5. Add the service account email as an Owner in Google Search Console');
      process.exit(1);
    }
    
    const keyData = JSON.parse(fs.readFileSync(CONFIG.keyFilePath, 'utf8'));
    return keyData;
  } catch (error) {
    console.error('❌ Error reading service account key:', error.message);
    process.exit(1);
  }
}

/**
 * Create a JWT token for authentication
 */
function createJWT(keyData) {
  const now = Math.floor(Date.now() / 1000);
  
  // JWT Header
  const jwtHeader = Buffer.from(JSON.stringify({
    alg: 'RS256',
    typ: 'JWT'
  })).toString('base64url');
  
  // JWT Payload
  const jwtPayload = Buffer.from(JSON.stringify({
    iss: keyData.client_email,
    scope: 'https://www.googleapis.com/auth/indexing',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600, // 1 hour expiration
    iat: now
  })).toString('base64url');
  
  // Sign the JWT
  const signInput = `${jwtHeader}.${jwtPayload}`;
  const privateKey = keyData.private_key;
  const signature = crypto.createSign('RSA-SHA256')
    .update(signInput)
    .sign(privateKey, 'base64url');
  
  return `${signInput}.${signature}`;
}

/**
 * Exchange JWT for an access token
 */
function getAccessToken(jwt) {
  return new Promise((resolve, reject) => {
    const postData = `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`;
    
    const options = {
      hostname: 'oauth2.googleapis.com',
      port: 443,
      path: '/token',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.access_token) {
            resolve(response.access_token);
          } else {
            reject(new Error(`Failed to get access token: ${data}`));
          }
        } catch (error) {
          reject(error);
        }
      });
    });
    
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

/**
 * Submit a URL for indexing
 */
function submitURL(accessToken, url) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      url: url,
      type: 'URL_UPDATED' // Use 'URL_DELETED' to remove from index
    });
    
    const options = {
      hostname: 'indexing.googleapis.com',
      port: 443,
      path: '/v3/urlNotifications:publish',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (res.statusCode === 200) {
            resolve({ success: true, url, response });
          } else {
            resolve({ success: false, url, error: response.error });
          }
        } catch (error) {
          resolve({ success: false, url, error: error.message });
        }
      });
    });
    
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

/**
 * Main function
 */
async function main() {
  console.log('🚀 Google Search Console URL Submission\n');
  console.log(`📍 Site: ${CONFIG.siteUrl}`);
  console.log(`📝 URLs to submit: ${CONFIG.urls.length}\n`);
  
  // Step 1: Read service account key
  console.log('⏳ Reading service account key...');
  const keyData = readServiceAccountKey();
  console.log('✅ Service account key loaded\n');
  
  // Step 2: Create JWT
  console.log('⏳ Creating JWT token...');
  const jwt = createJWT(keyData);
  console.log('✅ JWT token created\n');
  
  // Step 3: Get access token
  console.log('⏳ Getting access token...');
  const accessToken = await getAccessToken(jwt);
  console.log('✅ Access token obtained\n');
  
  // Step 4: Submit URLs
  console.log('📤 Submitting URLs for indexing...\n');
  
  const results = [];
  for (let i = 0; i < CONFIG.urls.length; i++) {
    const url = CONFIG.urls[i];
    console.log(`[${i + 1}/${CONFIG.urls.length}] Submitting: ${url}`);
    
    const result = await submitURL(accessToken, url);
    results.push(result);
    
    if (result.success) {
      console.log(`   ✅ Success`);
    } else {
      console.log(`   ❌ Failed:`, result.error?.message || 'Unknown error');
    }
    
    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 Submission Summary');
  console.log('='.repeat(60));
  
  const successCount = results.filter(r => r.success).length;
  const failCount = results.filter(r => !r.success).length;
  
  console.log(`✅ Successful: ${successCount}`);
  console.log(`❌ Failed: ${failCount}`);
  console.log(`📈 Total: ${results.length}`);
  
  if (failCount > 0) {
    console.log('\n⚠️  Failed submissions:');
    results.filter(r => !r.success).forEach(r => {
      console.log(`   - ${r.url}: ${r.error?.message || 'Unknown error'}`);
    });
  }
  
  console.log('\n💡 Note: It may take a few hours to several days for Google to crawl and index your URLs.');
  console.log('📊 Check indexing status in Google Search Console: https://search.google.com/search-console');
}

// Run the script
main().catch(error => {
  console.error('\n❌ Fatal error:', error.message);
  console.error(error.stack);
  process.exit(1);
});
