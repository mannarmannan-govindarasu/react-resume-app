# EC2 Security Group Setup - Detailed Fix

## 🔧 Common Errors and Solutions

### Error: "Cannot add security group rule"

**Solution:**
1. Make sure you're creating a NEW security group (not using existing)
2. Click "Create security group" option
3. Add rules ONE AT A TIME
4. Save each rule before adding the next

### Error: "Source type not available"

**Solution:**
- Use the dropdown to select source type
- Don't type manually - select from options:
  - "My IP" for SSH
  - "Anywhere-IPv4" for public access

### Error: "Port range required"

**Solution:**
- For Custom TCP, make sure you enter port number: `5000`
- Port should be in the "Port range" field

---

## 📋 Step-by-Step: Adding Security Group Rules

### Method 1: During Instance Launch (Recommended)

1. **On Launch Instance page**, scroll to **"Network settings"**
2. Click **"Edit"** button
3. Under **"Firewall (security groups)"**:
   - Select **"Create security group"** (radio button)
   - **Security group name**: `portfolio-sg`
   - **Description**: `Portfolio backend security group`

4. **Inbound rules section** - You'll see a table/list

5. **Add Rule 1 - SSH:**
   - Look for **"Add security group rule"** button or link
   - Click it
   - A new row/form appears
   - **Type**: Click dropdown → Select **"SSH"**
   - **Source**: Click dropdown → Select **"My IP"**
   - The rule appears in the list

6. **Add Rule 2 - HTTP:**
   - Click **"Add security group rule"** again
   - **Type**: Select **"HTTP"**
   - **Source**: Select **"Anywhere-IPv4"**
   - Rule appears in list

7. **Add Rule 3 - HTTPS:**
   - Click **"Add security group rule"** again
   - **Type**: Select **"HTTPS"**
   - **Source**: Select **"Anywhere-IPv4"**

8. **Add Rule 4 - Custom TCP:**
   - Click **"Add security group rule"** again
   - **Type**: Select **"Custom TCP"**
   - **Port range**: Type `5000`
   - **Source**: Select **"Anywhere-IPv4"**

9. **Verify all 4 rules are listed**, then continue with instance launch

---

### Method 2: Edit Security Group After Launch (Alternative)

If you already launched the instance:

1. Go to **EC2 Console** → **Instances**
2. Click on your instance
3. Go to **Security** tab
4. Click on the security group name (link)
5. Click **"Edit inbound rules"** button
6. Click **"Add rule"**
7. Add each rule as described above
8. Click **"Save rules"**

---

## 🎯 Visual Guide - What You Should See

### Inbound Rules Table Should Show:

| Type | Protocol | Port Range | Source |
|------|----------|------------|--------|
| SSH | TCP | 22 | Your IP (e.g., 123.45.67.89/32) |
| HTTP | TCP | 80 | 0.0.0.0/0 |
| HTTPS | TCP | 443 | 0.0.0.0/0 |
| Custom TCP | TCP | 5000 | 0.0.0.0/0 |

**✅ If you see all 4 rules, you're good!**

---

## ⚠️ Common Mistakes

### ❌ Wrong:
- Trying to add all rules at once
- Typing source manually instead of using dropdown
- Using existing security group with wrong rules
- Forgetting to save after adding each rule

### ✅ Correct:
- Add rules one at a time
- Use dropdown menus for Type and Source
- Create new security group
- Verify all 4 rules appear in the list

---

## 🔍 If You Still Get Errors

### Error: "Security group name already exists"

**Solution:**
- Use a different name: `portfolio-sg-2024` or `portfolio-backend-sg`
- Or use existing security group and edit it

### Error: "Invalid source"

**Solution:**
- For SSH: Use "My IP" (not manual IP entry)
- For others: Use "Anywhere-IPv4" (not "0.0.0.0/0" typed manually)

### Error: "Port out of range"

**Solution:**
- Make sure port is between 1-65535
- For Custom TCP, enter exactly: `5000`

---

## 📝 Alternative: Use Default Security Group (Simpler)

If you're having trouble, you can:

1. **Use default security group** instead of creating new
2. **After instance launches**, edit the default security group
3. Go to **Security Groups** in EC2 console
4. Select your default security group
5. Edit inbound rules and add the 4 rules

**This is simpler but less secure (default SG is shared)**

---

## ✅ Verification

After adding rules, verify:

1. **All 4 rules are listed** in inbound rules
2. **SSH source shows your IP** (not 0.0.0.0/0)
3. **Port 5000 is open** for Custom TCP
4. **Rules are saved** before launching instance

**Once verified, proceed with instance launch!**

---

## 🆘 Still Stuck?

**If you're still getting errors:**

1. **Take a screenshot** of the error message
2. **Note which step** you're on
3. **Try using default security group** first
4. **Edit rules after launch** (Method 2 above)

**The important thing is to have port 5000 open for your backend!**

