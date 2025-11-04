# CloudFront Setup Guide - Step by Step with Screenshots

## 🎯 You're on the CloudFront "Get started" Page

If you see:
- "Distribution name" field
- "Single website or app" option
- "Next" button at bottom

**You're on the right page!** Just follow these steps:

---

## STEP 1: Fill Basic Information (Current Page)

### On the "Get started" page:

1. **Distribution name**: 
   - Enter: `portfolio-frontend` (or leave empty)
   - This is just a label

2. **Description - optional**: 
   - Enter: `Portfolio frontend` (or leave empty)

3. **Distribution type**: 
   - ✅ **"Single website or app"** should already be selected
   - If not, select it (blue border)

4. **Route 53 managed domain - optional**: 
   - **LEAVE EMPTY** (skip this)
   - You don't need a domain right now

5. **Tags - optional**: 
   - Leave collapsed (don't need tags)

6. **Click "Next" button** (orange button, bottom right)

---

## STEP 2: Configure Origin (After Clicking Next)

**Now you'll see the Origin configuration section!**

### Origin Settings:

1. **Origin domain** (This is what you're looking for!):
   - Click the **search box** or **dropdown arrow**
   - You'll see a list of your S3 buckets
   - **Select your S3 bucket** (the one you created earlier)
   - It should look like: `portfolio-frontend-yourname.s3.us-east-1.amazonaws.com`
   - ⚠️ **Make sure you select the S3 bucket, NOT a CloudFront distribution**

2. **Origin path**: 
   - **Leave empty** ✅

3. **Name**: 
   - Auto-filled (usually `S3-bucketname`)
   - Leave as is ✅

4. **Origin access**: 
   - Select **"Public (using bucket policies)"** ✅
   - This is correct for public S3 buckets

**✅ Origin is now configured!**

---

## STEP 3: Default Behavior Settings (Scroll Down)

**Still on the same page, scroll down:**

1. **Viewer protocol policy**: 
   - Select **"Redirect HTTP to HTTPS"** ✅

2. **Allowed HTTP methods**: 
   - Select **"GET, HEAD, OPTIONS"** ✅

3. **Cache policy**: 
   - Select **"CachingOptimized"** (default) ✅

---

## STEP 4: Distribution Settings (Continue Scrolling)

**Keep scrolling on the same page:**

1. **Default root object**: 
   - Enter: `index.html` ✅
   - **This is important!**

2. **Price class**: 
   - Select **"Use only North America and Europe"** ✅
   - **This keeps it FREE!**

3. **Comment**: 
   - `Portfolio frontend - Free tier` (optional)

4. **WAF**: 
   - Leave **disabled** (costs extra)

---

## STEP 5: Create Distribution

1. **Scroll to bottom** of the page
2. **Review settings**:
   - ✅ Origin: Your S3 bucket
   - ✅ Default root object: `index.html`
   - ✅ Price class: "North America and Europe"

3. **Click "Create distribution"** (orange button)

---

## ⏳ Wait for Deployment

After clicking "Create distribution":

1. You'll see **"In Progress"** status
2. Wait **5-10 minutes** for deployment
3. Status will change to **"Deployed"** when ready

**While waiting:**
- Note your **Distribution ID** (starts with `E...`)
- Note your **Distribution domain name** (ends with `.cloudfront.net`)

---

## 🔍 Can't Find Origin Settings?

**If you don't see "Origin domain" field:**

1. **Make sure you clicked "Next"** on the first page
2. **Look for "Origin" section** - it might be collapsed
3. **Click to expand** if you see a triangle icon
4. **Check you're on the right page** - should say "Create distribution" not "Get started"

**Still stuck?** 
- Take a screenshot and describe what you see
- Or try refreshing the page and starting over

---

## ✅ After Distribution is Created

Once status shows "Deployed":

1. **Copy your CloudFront URL**:
   - Format: `https://d1234567890.cloudfront.net`
   - Found in "Distribution domain name" column

2. **Test it**:
   - Visit the URL in browser
   - You should see your portfolio (after uploading files to S3)

3. **Configure Error Pages** (see next section in main guide)

---

## 🆘 Quick Troubleshooting

### "I don't see S3 bucket in the dropdown"

**Solution:**
- Make sure your S3 bucket exists
- Check you're in the same AWS region (us-east-1)
- Try typing the bucket name in the search box
- Format: `bucketname.s3.us-east-1.amazonaws.com`

### "I see 'Origin domain' but it's empty"

**Solution:**
- Click the search box/dropdown
- Type your bucket name
- Select it from the list

### "I'm still on the first page"

**Solution:**
- You need to click **"Next"** button first
- Origin settings are on the **second page**

---

## 📝 Summary

1. **First page**: Fill basic info → Click "Next"
2. **Second page**: Select S3 bucket in "Origin domain" → Configure settings → Click "Create distribution"
3. **Wait**: 5-10 minutes for deployment
4. **Done**: Copy your CloudFront URL

**That's it!** The origin and region settings are on the second page after you click "Next". 🚀

