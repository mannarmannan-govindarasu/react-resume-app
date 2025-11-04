# Deploy to AWS Without CLI (Using AWS Console) - FREE TIER EDITION

This guide shows you how to deploy your portfolio using only the AWS Console web interface - **100% FREE TIER COMPATIBLE** - no CLI installation needed!

## 💰 FREE TIER LIMITS (What You Get Free)

- **EC2 t2.micro**: 750 hours/month (enough for 24/7)
- **S3 Storage**: 5 GB free
- **S3 Requests**: 20,000 GET requests/month
- **CloudFront**: 50 GB data transfer out/month
- **Data Transfer**: 15 GB/month between AWS services

**✅ This deployment stays within free tier limits!**

## 🎯 What We'll Do

1. Create S3 bucket (web interface) - FREE
2. Create CloudFront distribution (web interface) - FREE
3. Launch EC2 instance t2.micro (web interface) - FREE
4. Deploy frontend (manual upload) - FREE
5. Setup backend (SSH to EC2) - FREE

---

## STEP 1: Create S3 Bucket for Frontend

### 1.1 Go to S3 Console

1. Log in to AWS Console: https://console.aws.amazon.com
2. Search for "S3" in the top search bar
3. Click **S3** service

### 1.2 Create Bucket (FREE TIER)

1. Click **Create bucket** button
2. **Bucket name**: `portfolio-frontend-yourname` (must be unique globally)
   - Example: `portfolio-frontend-mannar-2024`
3. **AWS Region**: Choose `US East (N. Virginia) us-east-1` (FREE TIER REGION)
   - ⚠️ **Important**: Use us-east-1 to maximize free tier benefits
4. **Object Ownership**: Choose **ACLs enabled**
5. **Block Public Access**: **UNCHECK all boxes** (we need public access)
   - ⚠️ **Warning**: You'll see a warning - click "I understand" and continue
6. **Default encryption**: Leave as default (FREE)
7. Click **Create bucket**

**✅ This bucket stays within 5 GB free tier limit (your portfolio is ~1-2 MB)**

### 1.3 Configure Bucket for Static Website

1. Click on your bucket name
2. Go to **Properties** tab
3. Scroll to **Static website hosting**
4. Click **Edit**
5. **Static website hosting**: Enable
6. **Index document**: `index.html`
7. **Error document**: `index.html`
8. Click **Save changes**

### 1.4 Set Bucket Policy (Make it Public)

1. Go to **Permissions** tab
2. Scroll to **Bucket policy**
3. Click **Edit**
4. Click **Policy generator** or paste this JSON:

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

5. **Replace `YOUR_BUCKET_NAME`** with your actual bucket name
6. Click **Save changes**

**✅ Save your bucket name - you'll need it later!**

---

## STEP 2: Create CloudFront Distribution

### 2.1 Go to CloudFront Console

1. In AWS Console, search for "CloudFront"
2. Click **CloudFront** service

### 2.2 Create Distribution - Step 1: Basic Settings

**On the "Get started" page you see now:**

1. **Distribution name** (optional): `portfolio-frontend` or leave empty
   - You can add a name later if needed

2. **Description - optional**: `Portfolio frontend - Free tier` or leave empty

3. **Distribution type**: 
   - ✅ Select **"Single website or app"** (should already be selected)
   - This is the default option

4. **Route 53 managed domain - optional**: 
   - **SKIP THIS** (leave empty) - you'll configure domain later if needed
   - If you have a domain, you can add it later

5. **Tags - optional**: Leave collapsed (you can add tags later)

6. Click **"Next"** button (orange button at bottom right)

**Now you'll see the Origin configuration page!**

### 2.3 Configure Origin (This is where you select your S3 bucket)

**After clicking "Next", you'll see the Origin settings:**

1. **Origin domain**: 
   - Click the search/search icon or dropdown
   - **Type your S3 bucket name** or select from the list
   - It should show as: `YOUR_BUCKET_NAME.s3.us-east-1.amazonaws.com`
   - Example: `portfolio-frontend-mannar-2024.s3.us-east-1.amazonaws.com`
   - ⚠️ **Important**: Make sure you select the S3 bucket (not a CloudFront distribution)

2. **Origin path**: 
   - **Leave empty** (this is correct)

3. **Name**: 
   - Auto-filled (usually `S3-YOUR_BUCKET_NAME`)
   - You can leave it as is

4. **Origin access**: 
   - Select **"Public (using bucket policies)"** 
   - This allows CloudFront to access your public S3 bucket

5. Click **"Add origin"** if needed, or just continue to next section

### 2.4 Configure Default Behavior (Scroll down on same page)

**Still on the configuration page, scroll down:**

1. **Viewer protocol policy**: 
   - Select **"Redirect HTTP to HTTPS"**
   - This ensures secure connections

2. **Allowed HTTP methods**: 
   - Select **"GET, HEAD, OPTIONS"**
   - This is enough for static websites

3. **Cache policy**: 
   - Select **"CachingOptimized"** (default)
   - This is free tier friendly

4. **Origin request policy**: 
   - Leave as default or select **"None"**

5. **Response headers policy**: 
   - Leave as default

### 2.5 Configure Distribution Settings (Continue scrolling)

1. **Default root object**: 
   - Enter: `index.html`
   - This is important for React routing

2. **Price class**: 
   - Select **"Use only North America and Europe"**
   - This is FREE TIER FRIENDLY and reduces costs

3. **Comment**: 
   - `Portfolio frontend - Free tier` (optional)

4. **WAF**: 
   - Leave disabled (it costs extra)

5. **Alternate domain names (CNAMEs)**: 
   - Leave empty (you can add domain later)

6. **SSL certificate**: 
   - Leave as default (CloudFront provides free SSL)

### 2.6 Review and Create

1. Scroll to bottom of the page
2. **Review all settings**:
   - ✅ Origin points to your S3 bucket
   - ✅ Default root object is `index.html`
   - ✅ Price class is "North America and Europe"
   - ✅ Viewer protocol is "Redirect HTTP to HTTPS"

3. Click **"Create distribution"** button (orange button at bottom)

**💰 FREE TIER NOTE**: You get 50 GB data transfer free. Your portfolio will use <1 GB/month, so it's completely free!

**⏳ This takes 5-10 minutes to deploy. You'll see "In Progress" status.**

### 2.3 Configure Error Pages

1. Click on your distribution ID
2. Go to **Error pages** tab
3. Click **Create custom error response**

4. **HTTP error code**: `404: Not Found`
5. **Response page path**: `/index.html`
6. **HTTP response code**: `200: OK`
7. Click **Create custom error response**

8. Repeat for **403: Forbidden** error:
   - HTTP error code: `403`
   - Response page path: `/index.html`
   - HTTP response code: `200`

---

## STEP 3: Launch EC2 Instance

### 3.1 Go to EC2 Console

1. Search for "EC2" in AWS Console
2. Click **EC2** service

### 3.2 Launch Instance

1. Click **Launch instance**

2. **Name**: `portfolio-backend`

3. **Application and OS Images (Amazon Machine Image)**:
   - Click **Browse more AMIs**
   - Search for "Amazon Linux 2023"
   - Select **Amazon Linux 2023 AMI** (Free tier eligible)
   - ⚠️ **Must select free tier eligible AMI to stay free**

4. **Instance type**: 
   - **IMPORTANT**: Select **t2.micro** (Free tier eligible)
   - ⚠️ **DO NOT select larger instance types** - they cost money!
   - t2.micro gives you 1 vCPU, 1 GB RAM (enough for Node.js backend)

5. **Key pair (login)**:
   - Click **Create new key pair**
   - **Name**: `portfolio-key`
   - **Key pair type**: RSA
   - **Private key file format**: `.pem` (for Linux/Mac) or `.ppk` (for Windows PuTTY)
   - Click **Create key pair**
   - **⚠️ IMPORTANT: Download the key file! You can't download it again!**

6. **Network settings**:
   - Click **Edit** (or it might already be expanded)
   - **VPC**: Default VPC (should be auto-selected)
   - **Subnet**: Any default subnet (auto-selected)
   - **Auto-assign public IP**: **Enable** (turn ON if not already)
   - **Firewall (security groups)**: **Create security group**
   - **Security group name**: `portfolio-sg`
   - **Description**: `Security group for portfolio backend`

   **Add inbound rules one by one:**

   **Rule 1 - SSH:**
   - Click **"Add security group rule"** button
   - **Type**: Select **"SSH"** from dropdown
   - **Source type**: Select **"My IP"** (this automatically fills your IP)
   - Click **"Save"** or the rule is auto-saved

   **Rule 2 - HTTP:**
   - Click **"Add security group rule"** button again
   - **Type**: Select **"HTTP"** from dropdown
   - **Source type**: Select **"Anywhere-IPv4"** (this fills 0.0.0.0/0)
   - Or manually enter: `0.0.0.0/0`
   - Click **"Save"**

   **Rule 3 - HTTPS:**
   - Click **"Add security group rule"** button again
   - **Type**: Select **"HTTPS"** from dropdown
   - **Source type**: Select **"Anywhere-IPv4"** (fills 0.0.0.0/0)
   - Or manually enter: `0.0.0.0/0`
   - Click **"Save"**

   **Rule 4 - Custom TCP (Port 5000):**
   - Click **"Add security group rule"** button again
   - **Type**: Select **"Custom TCP"** from dropdown
   - **Port range**: Enter `5000`
   - **Source type**: Select **"Anywhere-IPv4"** (fills 0.0.0.0/0)
   - Or manually enter: `0.0.0.0/0`
   - Click **"Save"**

   **✅ You should now have 4 inbound rules listed**

7. **Configure storage**: 
   - **Size**: 8 GB (FREE TIER includes 30 GB EBS storage)
   - **Volume type**: gp3 (General Purpose SSD) - FREE
   - ⚠️ **Don't increase size** - 8 GB is enough and within free tier

8. Click **Launch instance**

9. Click **View all instances**

### 3.3 Get EC2 Details

1. Wait for instance to show **Running** status (green checkmark)
2. Click on the instance ID
3. **📝 Note these details:**
   - **Public IPv4 address**: `54.123.45.67` (example)13.53.194.223
   - **Instance ID**: `i-1234567890abcdef0`i-059d21162b8508b2b
   - **Security group**: Click to see details sg-03f8243d2c2ca18db

**✅ Save the Public IP address - you'll need it!**

---

## STEP 4: Build Frontend Locally

### 4.1 Build Your Frontend

On your local computer (where you have Node.js):

```bash
cd frontend

# Create production environment file
# Replace YOUR_EC2_IP with the IP from Step 3.3
echo "VITE_API_URL=http://YOUR_EC2_IP:5000/api" > .env.production

# Example:
# echo "VITE_API_URL=http://54.123.45.67:5000/api" > .env.production

# Install dependencies (if not done)
npm install

# Build for production
npm run build
```

This creates a `dist` folder with your built files.

---

## STEP 5: Upload Frontend to S3

### 5.1 Upload Files via AWS Console

1. Go back to **S3 Console**
2. Click on your bucket name
3. Click **Upload** button
4. Click **Add files**
5. Navigate to `frontend/dist` folder
6. **Select all files** (Ctrl+A or Cmd+A)
7. Click **Open**

8. **Scroll down to Permissions**:
   - Under **Predefined ACLs**: Select **Grant public-read access**
   - Click **Grant public-read access** button

9. Click **Upload**

**Wait for upload to complete**

### 5.2 Invalidate CloudFront Cache

1. Go to **CloudFront Console**
2. Click on your distribution ID
3. Go to **Invalidations** tab
4. Click **Create invalidation**
5. **Object paths**: Enter `/*`
6. Click **Create invalidation**

**⏳ Wait 2-3 minutes for cache to clear**

### 5.3 Test Your Frontend

Visit your CloudFront URL:
```
https://YOUR_DISTRIBUTION_DOMAIN.cloudfront.net
```

You can find the domain in CloudFront console under your distribution.

**🔍 Can't see your app?** Check `TROUBLESHOOTING_APP_NOT_VISIBLE.md` for common issues!

**Common problems:**
- ❌ Files not uploaded to S3 → Upload files first (Step 5.2)
- ❌ CloudFront still deploying → Wait 5-10 minutes (see how to check below)
- ❌ S3 bucket not public → Check bucket policy (Step 1.4)
- ❌ Cache not invalidated → Create invalidation (Step 5.2)

### 5.4 How to Check CloudFront Deployment Status

**Where to check:**

1. Go to **AWS Console** → Search for **"CloudFront"**
2. Click **CloudFront** service
3. You'll see a table/list of distributions
4. Look at the **"Status"** column for your distribution

**Status meanings:**

- **"In Progress"** (orange/yellow) = Still deploying, wait 5-10 minutes
- **"Deployed"** (green) = Ready to use! ✅
- **"Deploying"** = Still in progress, wait a bit more

**What you'll see:**

```
Distribution domain name          | Status
----------------------------------|----------
d1234567890.cloudfront.net       | Deployed ✅
```

**If status is "In Progress":**
- Wait 5-10 minutes
- Refresh the page (F5)
- Check again

**If status is "Deployed":**
- Your distribution is ready!
- Copy the "Distribution domain name"
- Visit: `https://YOUR_DISTRIBUTION_DOMAIN.cloudfront.net`
- Make sure you uploaded files to S3 first (Step 5.1)

---

## STEP 6: Connect to EC2 and Setup Backend

### 6.1 Connect to EC2 (Windows)

**Option A: Using Git Bash or WSL**

```bash
# Navigate to where you saved your .pem file
cd path/to/your/key

# Change permissions
chmod 400 portfolio-key.pem

# Connect (replace with your EC2 IP)
ssh -i portfolio-key.pem ec2-user@YOUR_EC2_IP
```

**Option B: Using PuTTY (Windows)**

1. Download PuTTY: https://www.putty.org/
2. Download PuTTYgen (comes with PuTTY)
3. Convert `.pem` to `.ppk`:
   - Open PuTTYgen
   - Click **Load** → Select your `.pem` file
   - Click **Save private key** → Save as `.ppk`
4. Open PuTTY:
   - **Host Name**: `ec2-user@YOUR_EC2_IP`
   - **Connection** → **SSH** → **Auth** → **Credentials**
   - Browse and select your `.ppk` file
   - Click **Open**

### 6.2 Install Node.js and PM2

Once connected to EC2, run these commands:

```bash
# Update system
sudo yum update -y

# Install Node.js 18
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Verify
node --version
npm --version

# Install PM2
sudo npm install -g pm2

# Install Git
sudo yum install -y git
```

### 6.3 Clone Your Repository

```bash
# Create app directory
mkdir -p ~/app
cd ~/app

# Clone your repository
# Replace with your actual GitHub repo URL
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Navigate to project
cd react-resume-project
```

### 6.4 Setup Backend

```bash
# Go to backend
cd backend

# Install dependencies
npm install --production

# Create .env file
nano .env
```

**In nano editor, paste this (replace with your values):**

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_connection_string
FRONTEND_URL=https://YOUR_CLOUDFRONT_DOMAIN.cloudfront.net
```

**To save:**
- Press `Ctrl + O`
- Press `Enter`
- Press `Ctrl + X`

### 6.5 Start Backend

```bash
# Go to project root
cd ~/app/react-resume-project

# Start with PM2
pm2 start ecosystem.config.js

# Check status
pm2 status

# View logs
pm2 logs portfolio-backend

# Save PM2 config
pm2 save

# Setup auto-start on boot
pm2 startup
```

**PM2 will show a command - copy and run it!**

Example:
```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u ec2-user --hp /home/ec2-user
```

### 6.6 Test Backend

```bash
# Test health endpoint
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

---

## STEP 7: Update CORS and Test

### 7.1 Update Backend .env

```bash
# Still on EC2
cd ~/app/react-resume-project/backend
nano .env
```

Make sure `FRONTEND_URL` matches your CloudFront domain:
```env
FRONTEND_URL=https://d1234567890.cloudfront.net
```

Save and exit (Ctrl+O, Enter, Ctrl+X)

### 7.2 Restart Backend

```bash
cd ~/app/react-resume-project
pm2 restart portfolio-backend
```

### 7.3 Test Everything

1. **Frontend**: Visit your CloudFront URL
2. **Contact Form**: Fill and submit - check if it works
3. **Backend API**: Test from browser console or Postman

---

## STEP 8: Setup MongoDB Atlas (If Not Done)

### 8.1 Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster (M0)

### 8.2 Create Database User

1. Go to **Database Access** → **Add New Database User**
2. **Username**: `portfolio-user`
3. **Password**: Create strong password (save it!)
4. **Database User Privileges**: **Atlas admin**
5. Click **Add User**

### 8.3 Whitelist IP

1. Go to **Network Access** → **Add IP Address**
2. Click **Add Current IP Address**
3. Or add your EC2 IP address (from Step 3.3)
4. Click **Confirm**

### 8.4 Get Connection String

1. Go to **Clusters** → Click **Connect**
2. Choose **Connect your application**
3. Copy connection string
4. Replace `<password>` with your password
5. Replace `<dbname>` with `portfolio`

**Example:**
```
mongodb+srv://portfolio-user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

**Use this in your backend .env file!**

---

## ✅ Verification Checklist

- [ ] S3 bucket created and files uploaded
- [ ] CloudFront distribution created and deployed
- [ ] EC2 instance running
- [ ] Backend running on EC2 (PM2 status shows running)
- [ ] Frontend accessible via CloudFront URL
- [ ] Contact form works
- [ ] MongoDB connection working

---

## 🔧 Troubleshooting

### Can't Connect to EC2

- Check security group allows SSH from your IP
- Verify you're using the correct key file
- On Windows, try PuTTY instead of SSH

### Frontend Not Loading

- Check S3 bucket policy allows public access
- Verify CloudFront distribution is deployed (wait 10 minutes)
- Check CloudFront invalidation completed

### Backend Not Responding

- Check PM2 status: `pm2 status`
- View logs: `pm2 logs portfolio-backend`
- Verify security group allows port 5000
- Check MongoDB connection string

### Contact Form Not Working

- Check browser console for errors
- Verify `FRONTEND_URL` in backend .env matches CloudFront URL
- Check CORS settings in backend code

---

## 💰 FREE TIER Cost Breakdown

### What You Get FREE (First 12 Months):

**EC2 (Free Tier):**
- ✅ 750 hours/month of t2.micro (enough for 24/7 operation)
- ✅ 30 GB EBS storage
- ✅ 15 GB data transfer out

**S3 (Always Free):**
- ✅ 5 GB storage (your portfolio is ~1-2 MB)
- ✅ 20,000 GET requests/month
- ✅ 2,000 PUT requests/month

**CloudFront (Always Free):**
- ✅ 50 GB data transfer out/month
- ✅ 2,000,000 HTTP/HTTPS requests/month

**Estimated Monthly Cost: $0.00** ✅

### After Free Tier (Month 13+):

If you exceed free tier limits:
- **EC2 t2.micro**: ~$8.50/month (if running 24/7)
- **S3**: ~$0.023 per GB (first 50 GB)
- **CloudFront**: ~$0.085 per GB (first 10 TB)
- **Total**: ~$8-12/month

**💡 TIP**: To stay free longer, you can:
- Stop EC2 when not in use (saves EC2 hours)
- Use CloudFront caching (reduces data transfer)
- Monitor usage in AWS Cost Explorer

---

## 📝 Important Information to Save

**S3:**
- Bucket name: `_________________`

**CloudFront:**
- Distribution ID: `_________________`
- Domain name: `_________________`

**EC2:**
- Public IP: `_________________`
- Instance ID: `_________________`
- Key file location: `_________________`

**MongoDB:**
- Connection string: `_________________`

---

## 🎉 You're Done!

Your portfolio should now be live at:
```
https://YOUR_CLOUDFRONT_DOMAIN.cloudfront.net
```

**✅ Everything is FREE and stays within free tier limits!**

No CLI needed! Everything was done through the web interface. 🚀

---

## 📊 Monitor Your Free Tier Usage

### Check Free Tier Status:

1. Go to AWS Console → **Billing Dashboard**
2. Click **Free Tier** in left menu
3. See your usage vs. free tier limits

### Set Up Billing Alerts (Recommended):

1. Go to **Billing Dashboard** → **Preferences**
2. Enable **Receive Billing Alerts**
3. Go to **CloudWatch** → **Alarms** → **Create Alarm**
4. Select **Billing** metric
5. Set threshold to $1 (to alert before charges)
6. Add your email for notifications

**This way you'll know if you're about to exceed free tier!**

---

## 💡 Free Tier Optimization Tips

1. **Use us-east-1 region** (most free tier benefits)
2. **Keep EC2 instance stopped** when not testing (saves hours)
3. **Enable CloudFront caching** (reduces data transfer)
4. **Monitor S3 requests** (stay under 20,000/month)
5. **Use t2.micro only** (don't upgrade to larger instances)
6. **Delete unused resources** (S3 buckets, old snapshots)

---

## ⚠️ Important Free Tier Notes

- **Free tier lasts 12 months** from account creation
- **Some services are always free** (S3 5GB, CloudFront 50GB)
- **EC2 free tier** is 750 hours/month (enough for 1 t2.micro running 24/7)
- **Monitor your usage** to avoid unexpected charges
- **Set billing alerts** to track spending

**Your deployment should cost $0/month for the first 12 months!** ✅

