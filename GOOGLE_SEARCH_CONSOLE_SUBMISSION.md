# Google Search Console URL Submission Guide

This guide explains how to configure and submit URLs to Google Search Console for indexing.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Setup Google Cloud Project](#setup-google-cloud-project)
3. [Configure Service Account](#configure-service-account)
4. [Add Service Account to Search Console](#add-service-account-to-search-console)
5. [Submit URLs Using the Script](#submit-urls-using-the-script)
6. [Alternative: Manual Submission](#alternative-manual-submission)
7. [Verify Indexing Status](#verify-indexing-status)

---

## Prerequisites

Before you begin, ensure you have:
- A Google account
- Access to Google Search Console
- Node.js installed on your system
- Your website already verified in Google Search Console

---

## Setup Google Cloud Project

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click **"New Project"**
4. Enter project name: `FixtureRB2B SEO`
5. Click **"Create"**

### Step 2: Enable the Indexing API

1. In the Google Cloud Console, go to **APIs & Services** > **Library**
2. Search for **"Indexing API"**
3. Click on it and then click **"Enable"**

---

## Configure Service Account

### Step 3: Create a Service Account

1. Go to **IAM & Admin** > **Service Accounts**
2. Click **"+ CREATE SERVICE ACCOUNT"**
3. Fill in the details:
   - **Service account name**: `gsc-url-submitter`
   - **Service account ID**: (auto-generated)
   - **Description**: `Service account for submitting URLs to Google Search Console`
4. Click **"Create and Continue"**
5. Skip the role assignment (click **"Continue"**)
6. Click **"Done"**

### Step 4: Generate JSON Key File

1. Find your newly created service account in the list
2. Click on the email address to open details
3. Go to the **"Keys"** tab
4. Click **"Add Key"** > **"Create new key"**
5. Select **"JSON"** format
6. Click **"Create"**
7. The JSON file will download automatically
8. **Rename it to `google-service-account.json`**
9. **Move it to your project root directory**: `/home/sardenesy/projects/fixturerb2b/google-service-account.json`

⚠️ **IMPORTANT**: This file contains sensitive credentials. Never commit it to Git!

The `.gitignore` file already includes rules to exclude this file.

---

## Add Service Account to Search Console

### Step 5: Grant Permissions in Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Select your property: `https://fixr2026.com`
3. Click on **"Settings"** (gear icon) in the left sidebar
4. Click on **"Users and permissions"**
5. Click **"+ ADD USER"**
6. Enter the **service account email** (found in your JSON file as `client_email`)
   - It looks like: `gsc-url-submitter@your-project-id.iam.gserviceaccount.com`
7. Set permission level to **"Owner"** (not just "Full")
8. Click **"Add"**

✅ **Important**: The service account must have **Owner** permission, not just Full permission.

---

## Submit URLs Using the Script

### Step 6: Run the Submission Script

Once everything is set up, run the script:

```bash
cd /home/sardenesy/projects/fixturerb2b
node scripts/google-search-console-submission.js
```

You should see output like:

```
🚀 Google Search Console URL Submission

📍 Site: https://fixr2026.com
📝 URLs to submit: 9

⏳ Reading service account key...
✅ Service account key loaded

⏳ Creating JWT token...
✅ JWT token created

⏳ Getting access token...
✅ Access token obtained

📤 Submitting URLs for indexing...

[1/9] Submitting: https://fixr2026.com/
   ✅ Success
[2/9] Submitting: https://fixr2026.com/products
   ✅ Success
...

============================================================
📊 Submission Summary
============================================================
✅ Successful: 9
❌ Failed: 0
📈 Total: 9

💡 Note: It may take a few hours to several days for Google to crawl and index your URLs.
📊 Check indexing status in Google Search Console: https://search.google.com/search-console
```

### Customize URLs to Submit

Edit the `scripts/google-search-console-submission.js` file and modify the `urls` array:

```javascript
const CONFIG = {
  // ... other config
  
  urls: [
    'https://fixr2026.com/',
    'https://fixr2026.com/products',
    // Add more URLs here
  ],
  
  // ... other config
};
```

---

## Alternative: Manual Submission

If you prefer not to use the API, you can manually submit URLs through the Google Search Console interface.

### Method 1: Submit Individual URLs

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Select your property
3. In the top search bar, paste a URL (e.g., `https://fixr2026.com/`)
4. Press Enter
5. Click **"Request Indexing"**
6. Repeat for each URL

### Method 2: Submit Sitemap

1. Go to Google Search Console
2. In the left sidebar, click **"Sitemaps"**
3. Enter your sitemap URL: `sitemap.xml`
4. Click **"Submit"**

Your sitemap is already available at: `https://fixr2026.com/sitemap.xml`

### Method 3: URL Inspection Tool

1. Go to Google Search Console
2. Click **"URL Inspection"** in the left sidebar
3. Enter a URL
4. Click **"Request Indexing"**

---

## Verify Indexing Status

### Check if URLs are Indexed

1. Go to Google Search Console
2. Click **"Pages"** in the left sidebar (under "Indexing")
3. Review the coverage report:
   - **Submitted and indexed**: URLs that Google has indexed
   - **Crawled - currently not indexed**: URLs crawled but not yet indexed
   - **Discovered - currently not indexed**: URLs found but not yet crawled

### Use the URL Inspection Tool

1. Click **"URL Inspection"** in the left sidebar
2. Enter a URL from your site
3. Check the status:
   - **"URL is on Google"**: Successfully indexed ✅
   - **"URL is not on Google"**: Not yet indexed ❌

### Monitor Performance

1. Click **"Performance"** in the left sidebar
2. View:
   - Total clicks
   - Total impressions
   - Average CTR
   - Average position

---

## Troubleshooting

### Error: "Permission denied"

**Solution**: 
- Ensure the service account has **Owner** permission in Search Console (not just Full)
- Double-check you added the correct service account email

### Error: "Invalid JWT" or "Authentication failed"

**Solution**:
- Verify the JSON key file is valid and not corrupted
- Check the file path in the script matches where you saved the key
- Ensure the Indexing API is enabled in your Google Cloud project

### Error: "URL not owned by user"

**Solution**:
- Verify the URL is correctly registered in Search Console
- Make sure you're using the exact same URL format (with/without www, http/https)

### URLs Not Being Indexed

**Possible causes**:
- Content quality issues
- Duplicate content
- Robots.txt blocking
- Noindex meta tags
- Poor site structure

**Solutions**:
- Check `robots.txt` doesn't block important pages
- Remove any `noindex` meta tags from pages you want indexed
- Improve content quality and uniqueness
- Build internal links between pages
- Submit a sitemap

---

## Best Practices

### When to Submit URLs

✅ **Submit when**:
- Publishing new content
- Making significant updates to existing pages
- Fixing indexing issues
- After major site restructuring

❌ **Don't submit when**:
- Making minor text changes
- Multiple times per day (avoid spamming)
- For pages with thin or low-quality content

### Frequency Limits

- Google allows up to **200 URL submissions per day** via the Indexing API
- For most sites, submitting once per week is sufficient
- Focus on high-priority pages first

### Monitoring

- Check Search Console weekly for indexing status
- Monitor the "Coverage" report for errors
- Track performance metrics over time
- Set up email alerts for critical issues

---

## Additional Resources

- [Google Indexing API Documentation](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Google Search Console Help](https://support.google.com/webmasters)
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

---

## Quick Reference Commands

```bash
# Navigate to project
cd /home/sardenesy/projects/fixturerb2b

# Run URL submission script
node scripts/google-search-console-submission.js

# Check if script has proper permissions
chmod +x scripts/google-search-console-submission.js

# Verify JSON key file exists
ls -la google-service-account.json

# Test with a single URL (modify script temporarily)
# Edit the urls array to include only one URL for testing
```

---

## Support

If you encounter issues:
1. Check the error message carefully
2. Verify all setup steps were completed
3. Review Google's official documentation
4. Check the service account permissions in Search Console
5. Ensure the Indexing API is enabled

For additional help, consult:
- [Google Search Console Community](https://support.google.com/webmasters/community)
- [Stack Overflow - google-search-console tag](https://stackoverflow.com/questions/tagged/google-search-console)
