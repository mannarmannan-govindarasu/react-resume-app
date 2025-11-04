# AWS Free Tier - Complete Guide for Portfolio Deployment

## 🎯 What You Get FREE

### Always Free (No Expiration):

- **S3**: 5 GB storage, 20,000 GET requests/month
- **CloudFront**: 50 GB data transfer out/month
- **Data Transfer**: 15 GB/month between AWS services

### Free for 12 Months:

- **EC2 t2.micro**: 750 hours/month (enough for 24/7)
- **EBS Storage**: 30 GB General Purpose SSD
- **Data Transfer Out**: 15 GB to internet

## ✅ Your Portfolio Deployment - FREE TIER COMPATIBLE

| Service | Your Usage | Free Tier Limit | Status |
|---------|-----------|-----------------|--------|
| **EC2 t2.micro** | 730 hours/month | 750 hours | ✅ FREE |
| **S3 Storage** | ~2 MB | 5 GB | ✅ FREE |
| **S3 Requests** | ~1,000/month | 20,000/month | ✅ FREE |
| **CloudFront Transfer** | ~500 MB/month | 50 GB/month | ✅ FREE |
| **EBS Storage** | 8 GB | 30 GB | ✅ FREE |

**Total Monthly Cost: $0.00** ✅

## 📋 Free Tier Checklist

### Before You Start:

- [ ] AWS account created (free tier eligible)
- [ ] Account is less than 12 months old (for EC2 free tier)
- [ ] You're using us-east-1 region (best free tier coverage)
- [ ] You selected t2.micro instance (not larger)
- [ ] Billing alerts configured

### During Deployment:

- [ ] Use only t2.micro instance
- [ ] Keep storage at 8 GB (default)
- [ ] Use us-east-1 region for all services
- [ ] Don't enable unnecessary paid features
- [ ] Use CloudFront price class: "North America and Europe only"

### After Deployment:

- [ ] Monitor usage in AWS Cost Explorer
- [ ] Set up billing alerts
- [ ] Check free tier status monthly
- [ ] Stop EC2 when not in use (optional)

## 💰 Cost Breakdown

### Month 1-12 (FREE):

```
EC2 t2.micro (730 hours):     $0.00 ✅
S3 Storage (2 MB):             $0.00 ✅
S3 Requests (1,000):          $0.00 ✅
CloudFront (500 MB):           $0.00 ✅
EBS Storage (8 GB):            $0.00 ✅
Data Transfer (5 GB):         $0.00 ✅
────────────────────────────────────
TOTAL:                        $0.00 ✅
```

### Month 13+ (If You Continue):

```
EC2 t2.micro (730 hours):     $8.50
S3 Storage (2 MB):             $0.00 ✅ (still free)
S3 Requests (1,000):          $0.00 ✅ (still free)
CloudFront (500 MB):           $0.00 ✅ (still free)
EBS Storage (8 GB):            $0.80
Data Transfer (5 GB):          $0.45
────────────────────────────────────
TOTAL:                        ~$9.75/month
```

**Note**: S3 and CloudFront free tiers don't expire!

## 🚨 Avoid These Costly Mistakes

### ❌ DON'T:

1. **Don't use larger EC2 instances** (t2.small, t2.medium cost money)
2. **Don't use multiple EC2 instances** (only 750 hours total)
3. **Don't increase EBS storage** beyond 30 GB
4. **Don't use other regions** (us-east-1 has best free tier)
5. **Don't enable premium CloudFront features**
6. **Don't forget to stop EC2** when not testing (saves hours)

### ✅ DO:

1. **Use t2.micro only** (free tier eligible)
2. **Use us-east-1 region** (best free tier)
3. **Monitor usage** in AWS Cost Explorer
4. **Set billing alerts** at $1 threshold
5. **Use CloudFront caching** (reduces data transfer)
6. **Delete unused resources** (snapshots, old buckets)

## 📊 Monitoring Free Tier Usage

### Check Your Usage:

1. **AWS Console** → **Billing Dashboard**
2. Click **Free Tier** in left menu
3. See usage vs. limits for each service

### Set Up Billing Alerts:

1. **AWS Console** → **CloudWatch** → **Alarms**
2. Click **Create Alarm**
3. Select **Billing** metric
4. Set threshold: **$1.00**
5. Add email for notifications
6. Click **Create Alarm**

### Monitor Daily:

```bash
# Check EC2 usage (if you have CLI)
aws ec2 describe-instances --query 'Reservations[*].Instances[*].[InstanceId,InstanceType,State.Name]'

# Check S3 usage
# Go to S3 Console → Metrics tab
```

## 🎯 Free Tier Limits Reference

### EC2 (First 12 Months):

- **750 hours/month** of t2.micro, t3.micro, or t4g.micro
- **30 GB** EBS General Purpose SSD
- **15 GB** data transfer out
- **1 million** I/O requests

### S3 (Always Free):

- **5 GB** standard storage
- **20,000** GET requests
- **2,000** PUT requests
- **100 GB** data transfer out

### CloudFront (Always Free):

- **50 GB** data transfer out
- **2,000,000** HTTP/HTTPS requests
- **1,000,000** invalidation requests

## 💡 Tips to Stay Free

1. **Use One t2.micro Instance**: Don't launch multiple instances
2. **Stop When Not Testing**: Stop EC2 to save hours (optional)
3. **Use CloudFront Caching**: Reduces data transfer
4. **Optimize Images**: Smaller images = less data transfer
5. **Monitor Regularly**: Check usage weekly
6. **Set Alerts**: Get notified before charges

## ⚠️ What Happens After 12 Months?

### Services That Stay Free:

- ✅ S3 (5 GB storage, 20K requests)
- ✅ CloudFront (50 GB transfer)
- ✅ Lambda (1M requests)
- ✅ API Gateway (1M requests)

### Services That Become Paid:

- ❌ EC2 t2.micro: ~$8.50/month (if running 24/7)
- ❌ EBS Storage: ~$0.10/GB/month (after 30 GB free)
- ❌ Data Transfer: ~$0.09/GB (after 15 GB free)

**But S3 and CloudFront stay free forever!**

## 📞 Free Tier Support

### If You See Unexpected Charges:

1. **Check Cost Explorer**: See what's costing money
2. **Check Free Tier Dashboard**: See if you exceeded limits
3. **Review Recent Activity**: Check what you created
4. **Contact AWS Support**: Free tier support is free

### Common Issues:

- **EC2 running 2 instances**: Only 750 hours total, not per instance
- **Wrong region**: Some regions have different free tier
- **Large instance type**: Only t2.micro is free
- **Extra storage**: Only 30 GB EBS is free

## ✅ Free Tier Verification

After deployment, verify you're within free tier:

1. **AWS Console** → **Billing Dashboard**
2. Click **Free Tier** tab
3. Check each service:
   - EC2: Should show ~730 hours used
   - S3: Should show <1 GB used
   - CloudFront: Should show <1 GB used
   - EBS: Should show ~8 GB used

**All should be within free tier limits!** ✅

---

## 🎉 Summary

Your portfolio deployment:
- ✅ Uses only free tier eligible services
- ✅ Stays within all free tier limits
- ✅ Costs $0/month for first 12 months
- ✅ S3 and CloudFront stay free forever
- ✅ EC2 becomes ~$8.50/month after 12 months

**You're all set to deploy for FREE!** 🚀

