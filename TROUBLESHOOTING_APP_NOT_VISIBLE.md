# Troubleshooting: App Not Visible in Browser

## 🔍 Quick Checklist

Let's go through each step to find what's missing:

### ✅ Step 1: Check S3 Bucket Has Files

**Question:** Have you uploaded your frontend files to S3?

**Check:**
1. Go to **S3 Console** → Your bucket
2. Click on your bucket name
3. **Do you see files?** (index.html, assets folder, etc.)

**If NO files:**
- You need to upload frontend files first (see Step 5 below)

**If YES files:**
- Continue to Step 2

---

### ✅ Step 2: Check CloudFront Distribution Status

**Question:** Is your CloudFront distribution deployed?

**Check:**
1. Go to **CloudFront Console**
2. Click on your distribution
3. **Status** should be **"Deployed"** (green)
4. If it says **"In Progress"** - wait 5-10 more minutes

**If still "In Progress":**
- Wait for deployment to complete
- It can take up to 15 minutes

**If "Deployed":**
- Continue to Step 3

---

### ✅ Step 3: Check CloudFront URL

**Question:** Are you using the correct CloudFront URL?

**Find your URL:**
1. In CloudFront Console, find your distribution
2. Look at **"Distribution domain name"** column
3. It should look like: `d1234567890.cloudfront.net`
4. Your full URL: `https://d1234567890.cloudfront.net`

**Test:**
- Visit this URL in your browser
- What do you see?

---

### ✅ Step 4: Check S3 Bucket Policy

**Question:** Is your S3 bucket public?

**Check:**
1. Go to **S3 Console** → Your bucket
2. **Permissions** tab
3. **Block public access**: Should be OFF (all unchecked)
4. **Bucket policy**: Should have a policy allowing public read

**If bucket policy is missing:**
- Go to **Permissions** → **Bucket policy** → **Edit**
- Paste this (replace YOUR_BUCKET_NAME):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```

---

### ✅ Step 5: Upload Frontend Files to S3

**If you haven't uploaded files yet:**

1. **Build your frontend locally:**
```bash
cd frontend
npm install
npm run build
```

2. **Upload to S3:**
   - Go to **S3 Console** → Your bucket
   - Click **Upload** button
   - Click **Add files**
   - Select ALL files from `frontend/dist` folder
   - **Important**: Select all files including:
     - `index.html`
     - `assets/` folder (all files inside)
     - Any other files
   - Scroll down to **Permissions**
   - Under **Predefined ACLs**: Select **"Grant public-read access"**
   - Click **Upload**

3. **Wait for upload to complete**

4. **Invalidate CloudFront cache:**
   - Go to **CloudFront Console**
   - Click your distribution ID
   - Go to **Invalidations** tab
   - Click **Create invalidation**
   - Enter: `/*`
   - Click **Create invalidation**
   - Wait 2-3 minutes

---

## 🚨 Common Issues & Solutions

### Issue 1: "Access Denied" or "403 Forbidden"

**Cause:** S3 bucket not public or bucket policy missing

**Fix:**
1. Check S3 bucket policy (Step 4 above)
2. Make sure "Block public access" is OFF
3. Re-upload files with public-read ACL

---

### Issue 2: "404 Not Found" or Blank Page

**Cause:** Files not uploaded or wrong folder structure

**Fix:**
1. Check S3 bucket has `index.html` in root
2. Make sure all files are uploaded (not just some)
3. Check CloudFront default root object is `index.html`

---

### Issue 3: "This site can't be reached"

**Cause:** CloudFront not deployed or wrong URL

**Fix:**
1. Check CloudFront status is "Deployed"
2. Use the exact URL from CloudFront console
3. Wait if status is "In Progress"

---

### Issue 4: Old Version Shows (Cached)

**Cause:** CloudFront cache not invalidated

**Fix:**
1. Go to CloudFront → Your distribution
2. **Invalidations** tab → **Create invalidation**
3. Enter: `/*`
4. Wait 2-3 minutes
5. Refresh browser (hard refresh: Ctrl+F5)

---

### Issue 5: "Connection Refused" or API Errors

**Cause:** Backend not running or wrong API URL

**Fix:**
1. Check backend is running on EC2 (see backend setup steps)
2. Check frontend `.env.production` has correct EC2 IP
3. Rebuild frontend after fixing `.env.production`

---

## 📋 Step-by-Step: Upload Files to S3

### If you haven't done this yet:

**1. Build Frontend Locally:**

On your computer (where you have Node.js):

```bash
# Navigate to project
cd react-resume-project/frontend

# Create production environment file
# Replace 13.53.194.223 with your EC2 IP
echo "VITE_API_URL=http://13.53.194.223:5000/api" > .env.production

# Install dependencies (if not done)
npm install

# Build for production
npm run build
```

**2. Upload to S3:**

1. Go to **AWS Console** → **S3**
2. Click your bucket name
3. Click **Upload** button
4. Click **Add files**
5. Navigate to `frontend/dist` folder
6. **Select ALL files:**
   - Press `Ctrl+A` (Windows) or `Cmd+A` (Mac)
   - Or manually select:
     - `index.html`
     - `assets/` folder (select the folder, it will include all files)
     - Any other files
7. Click **Open**
8. **Scroll down to Permissions:**
   - Under **"Predefined ACLs"**
   - Click dropdown → Select **"Grant public-read access"**
9. Click **Upload** button at bottom
10. Wait for upload to complete (shows "Upload succeeded")

**3. Invalidate CloudFront:**

1. Go to **CloudFront Console**
2. Click your distribution ID
3. Go to **Invalidations** tab
4. Click **Create invalidation**
5. **Object paths**: Enter `/*`
6. Click **Create invalidation**
7. Wait 2-3 minutes

**4. Test:**

Visit your CloudFront URL:
```
https://YOUR_DISTRIBUTION_DOMAIN.cloudfront.net
```

---

## 🔧 Quick Test Checklist

Run through this quickly:

- [ ] S3 bucket has files (index.html visible)
- [ ] S3 bucket policy allows public read
- [ ] CloudFront status is "Deployed"
- [ ] CloudFront invalidation completed
- [ ] Using correct CloudFront URL
- [ ] Browser cache cleared (try Ctrl+F5)
- [ ] Frontend built with correct API URL

---

## 🆘 Still Not Working?

**Share this information:**

1. **What do you see when visiting CloudFront URL?**
   - Blank page?
   - Error message?
   - "Access Denied"?
   - Something else?

2. **S3 bucket status:**
   - How many files in bucket?
   - Do you see index.html?

3. **CloudFront status:**
   - Is it "Deployed" or "In Progress"?

4. **Error message:**
   - Any error in browser console? (Press F12 → Console tab)

With this info, I can help you fix it! 🚀

