# Build and Deploy Latest Changes to AWS

Quick guide to build your frontend and deploy to AWS S3 + CloudFront.

## 🚀 Quick Steps

### Step 1: Build the Frontend

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (if needed)
npm install

# Build for production
npm run build
```

This creates a `dist/` folder with optimized production files.

---

### Step 2: Get Your AWS Details

You need two things:
1. **S3 Bucket Name** - Where your frontend files are stored
2. **CloudFront Distribution ID** - To invalidate cache

**Find your S3 Bucket:**
```bash
aws s3 ls
```

**Find your CloudFront Distribution:**
```bash
aws cloudfront list-distributions --query 'DistributionList.Items[*].[Id,DomainName]' --output table
```

Or check in AWS Console:
- S3: https://console.aws.amazon.com/s3
- CloudFront: https://console.aws.amazon.com/cloudfront

---

### Step 3: Deploy to S3

```bash
# Replace YOUR_BUCKET_NAME with your actual bucket name
aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete
```

Example:
```bash
aws s3 sync dist/ s3://portfolio-frontend-123456789012-us-east-1 --delete
```

The `--delete` flag removes old files that are no longer in your build.

---

### Step 4: Invalidate CloudFront Cache

```bash
# Replace YOUR_DISTRIBUTION_ID with your actual distribution ID
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

Example:
```bash
aws cloudfront create-invalidation --distribution-id E1234567890ABC --paths "/*"
```

**⏳ Wait 2-3 minutes** for CloudFront cache to clear.

---

### Step 5: Verify Deployment

Visit your CloudFront URL (from Step 2) to see your updated resume with the new role!

---

## 📝 All-in-One Command (After Setting Variables)

If you know your bucket name and distribution ID, you can set them as environment variables:

```bash
# Set your values
export S3_BUCKET="your-bucket-name"
export CF_DIST_ID="your-distribution-id"

# Build and deploy
cd frontend && npm run build && cd .. && \
aws s3 sync frontend/dist/ s3://$S3_BUCKET --delete && \
aws cloudfront create-invalidation --distribution-id $CF_DIST_ID --paths "/*"
```

---

## 🔧 Troubleshooting

### "aws: command not found"
- Install AWS CLI: https://aws.amazon.com/cli/
- Configure: `aws configure`

### "Access Denied"
- Check AWS credentials: `aws configure list`
- Verify S3 bucket permissions

### Changes not showing
- Wait 2-3 minutes after CloudFront invalidation
- Clear browser cache (Ctrl+Shift+R)
- Check CloudFront invalidation status in AWS Console

### Build fails
- Make sure you're in the `frontend` directory
- Run `npm install` first
- Check for any errors in the terminal

---

## 💡 Alternative: Use the Deployment Script

You can also use the provided `deploy.sh` script (edit it with your bucket/distribution IDs first).


