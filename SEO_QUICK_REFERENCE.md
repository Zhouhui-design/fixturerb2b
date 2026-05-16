# SEO Optimization Quick Reference

## 🚀 Quick Commands

### Build and Deploy
```bash
cd /home/sardenesy/projects/fixturerb2b
npm run build
scp -r dist/* root@167.99.134.217:/var/www/fixr2026.com/
```

### Submit URLs to Google Search Console
```bash
cd /home/sardenesy/projects/fixturerb2b
node scripts/google-search-console-submission.js
```

---

## 📋 Configuration Checklist

### Before First Use of GSC Script

- [ ] Create Google Cloud Project
- [ ] Enable Indexing API
- [ ] Create Service Account
- [ ] Download JSON key file
- [ ] Save as `google-service-account.json` in project root
- [ ] Add service account email as **Owner** in Google Search Console
- [ ] Replace `YOUR_VERIFICATION_CODE_HERE` in `index.html` with actual Google verification code

### Verify Deployment

```bash
# Check if files are deployed
ssh root@167.99.134.217 "ls -lh /var/www/fixr2026.com/index.html"

# Verify meta tags
ssh root@167.99.134.217 "grep 'og:image' /var/www/fixr2026.com/index.html"

# Check performance hints
ssh root@167.99.134.217 "grep 'preload' /var/www/fixr2026.com/index.html | head -5"
```

---

## 🔍 Testing URLs

### Social Media Validators
- **Facebook**: https://developers.facebook.com/tools/debug/
- **Twitter**: https://cards-dev.twitter.com/validator
- **LinkedIn**: https://www.linkedin.com/post-inspector/

### Performance Testing
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **WebPageTest**: https://www.webpagetest.org/

### SEO Testing
- **Google Search Console**: https://search.google.com/search-console
- **Bing Webmaster Tools**: https://www.bing.com/webmasters
- **Sitemap**: https://fixr2026.com/sitemap.xml
- **Robots.txt**: https://fixr2026.com/robots.txt

---

## 📊 Key Files Modified

| File | Purpose |
|------|---------|
| `index.html` | Meta tags, resource hints, performance optimizations |
| `vite.config.ts` | Build optimization settings |
| `scripts/google-search-console-submission.js` | Automated URL submission |
| `GOOGLE_SEARCH_CONSOLE_SUBMISSION.md` | Detailed setup guide |
| `.gitignore` | Security rules for sensitive files |

---

## ⚙️ Customization Points

### Update URLs to Submit
Edit `scripts/google-search-console-submission.js`:
```javascript
const CONFIG = {
  urls: [
    'https://fixr2026.com/',
    'https://fixr2026.com/products',
    // Add more URLs here
  ],
};
```

### Update Social Media Links
Edit `index.html` line ~38:
```html
<meta property="article:publisher" content="https://www.facebook.com/FixtureRB2B" />
```

Edit structured data line ~127:
```json
"sameAs": [
  "https://www.facebook.com/FixtureRB2B",
  "https://www.instagram.com/fixturerb2b",
  "https://www.linkedin.com/company/fixturerb2b"
]
```

### Add More Resource Hints
Edit `index.html` around line 82-103:
```html
<!-- Preload additional critical resources -->
<link rel="preload" href="/path/to/critical-resource" as="..." />

<!-- Prefetch likely next pages -->
<link rel="prefetch" href="/likely-next-page" as="document" />
```

---

## 🐛 Troubleshooting

### GSC Script Fails with "Permission denied"
**Solution**: Ensure service account has **Owner** permission (not just Full) in Search Console

### GSC Script Fails with "Invalid JWT"
**Solution**: 
1. Check JSON key file is valid
2. Verify file path is correct
3. Ensure Indexing API is enabled

### URLs Not Being Indexed
**Check**:
1. Sitemap submitted in GSC
2. No `noindex` meta tags on pages
3. `robots.txt` not blocking pages
4. Content quality is good

### Social Media Preview Not Showing
**Fix**:
1. Clear cache using platform's debugger tool
2. Wait 24-48 hours for cache to refresh
3. Verify image URL is accessible (1200x630px recommended)

---

## 📈 Monitoring Schedule

### Daily
- Check GSC for critical errors
- Monitor site uptime

### Weekly
- Review indexing status in GSC
- Check PageSpeed Insights scores
- Submit new/updated URLs via script

### Monthly
- Analyze performance trends
- Review search queries in GSC
- Update sitemap if needed
- Test social media previews

---

## 💡 Best Practices

### When to Submit URLs
✅ **Do submit**:
- New pages published
- Major content updates
- After fixing indexing issues

❌ **Don't submit**:
- Minor text changes
- More than once per day
- Low-quality or duplicate content

### Optimal Image Sizes for Social Media
- **Open Graph**: 1200 x 630 pixels
- **Twitter Card**: 1200 x 600 pixels
- **Format**: JPEG or PNG
- **Max size**: 5MB

### Resource Hints Priority
1. **dns-prefetch**: External domains you'll connect to
2. **preconnect**: Critical external domains (fonts, analytics)
3. **preload**: Current page critical resources
4. **prefetch**: Next page likely resources

---

## 📞 Support Resources

### Documentation
- `GOOGLE_SEARCH_CONSOLE_SUBMISSION.md` - Complete GSC setup guide
- `SEO_OPTIMIZATION_SUMMARY_2026.md` - This optimization summary
- `SUBMIT_SITEMAP_TO_GOOGLE.md` - Sitemap submission guide

### Official Docs
- [Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
- [Vite Build Optimization](https://vitejs.dev/guide/build.html)

---

## ✨ Summary

All SEO optimizations are complete and deployed! 

**Next Steps**:
1. Set up Google Search Console API access (see `GOOGLE_SEARCH_CONSOLE_SUBMISSION.md`)
2. Run the URL submission script
3. Monitor indexing progress in GSC
4. Test social media sharing previews

**Status**: ✅ Ready for use  
**Deployed**: https://fixr2026.com  
**Last Updated**: April 23, 2026
