#!/bin/bash

# GSC Configuration Check Script
# This script verifies that all prerequisites are met before running URL submission

echo "🔍 Checking Google Search Console API Configuration..."
echo ""

# Check 1: JSON key file exists
if [ -f "google-service-account.json" ]; then
    echo "✅ Step 1: Service Account JSON key file found"
    
    # Extract service account email
    SERVICE_EMAIL=$(grep -o '"client_email": "[^"]*"' google-service-account.json | cut -d'"' -f4)
    echo "   📧 Service Account Email: $SERVICE_EMAIL"
else
    echo "❌ Step 1: Service Account JSON key file NOT found"
    echo "   📍 Expected location: /home/sardenesy/projects/fixturerb2b/google-service-account.json"
    echo "   💡 Action: Please download the JSON key file from Google Cloud Console"
    exit 1
fi

# Check 2: Verify JSON structure
if grep -q "private_key" google-service-account.json && grep -q "client_email" google-service-account.json; then
    echo "✅ Step 2: JSON key file structure is valid"
else
    echo "❌ Step 2: JSON key file appears to be invalid or corrupted"
    exit 1
fi

# Check 3: Check if Node.js is available
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Step 3: Node.js is installed ($NODE_VERSION)"
else
    echo "❌ Step 3: Node.js is NOT installed"
    exit 1
fi

# Check 4: Verify script exists
if [ -f "scripts/google-search-console-submission.js" ]; then
    echo "✅ Step 4: URL submission script found"
else
    echo "❌ Step 4: URL submission script NOT found"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ All prerequisites are met!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 Next Steps:"
echo "1. Ensure the service account email has been added as OWNER in Google Search Console"
echo "2. Run the URL submission script:"
echo "   node scripts/google-search-console-submission.js"
echo ""
