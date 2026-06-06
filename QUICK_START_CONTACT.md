# 🚀 Contact Form - Quick Start

## What's Changed

Your contact form now **sends all messages directly to your email** (enactusrajguru2025@gmail.com) with beautiful formatting and validation!

## 🎯 3-Step Setup

### Step 1: Get Gmail App Password (5 minutes)

If using Gmail (recommended):

1. Go to: https://myaccount.google.com/security
2. Click "2-Step Verification" (enable it if not already enabled)
3. Go to: https://myaccount.google.com/apppasswords
4. Select "Mail" and "Windows Computer"
5. Copy the **16-character password**

### Step 2: Update Email Configuration

Edit `backend/.env` - Replace these lines:

```
SENDER_EMAIL="your_email@gmail.com"        ← Your Gmail address
SENDER_PASSWORD="your_app_password"         ← The 16-char password from Step 1
```

That's it! Recipient is already set to `enactusrajguru2025@gmail.com`

### Step 3: Install & Run

```bash
# Terminal 1: Backend
cd backend
pip install -r requirements.txt
python server.py

# Terminal 2: Frontend
cd frontend
npm start
```

## ✅ Test It

1. Open http://localhost:3000
2. Go to Contact page
3. Fill in the form
4. Click "Send Message"
5. **Check your email!** ✉️

## 🎨 What's New

- ✅ Real-time form validation
- ✅ Error messages for each field
- ✅ Loading spinner during send
- ✅ Success/error notifications
- ✅ Professional email template
- ✅ Database backup of all messages
- ✅ Form auto-clears after submission

## 📧 Email Example

You'll receive emails like:

```
From: Enactus Contact Form
Subject: New Contact Form Submission: Partnership Inquiry

---

John Doe (john@example.com) sent:

Subject: Partnership Inquiry

Hi, I'd like to discuss a partnership
opportunity with your organization...
```

## ❓ Issues?

**Email not sending?**

- Check `.env` - all 5 email lines must be filled
- Verify Gmail password is the APP PASSWORD (16 chars), not your regular password
- Check server logs for error messages

**Form not submitting?**

- Open browser console (F12) and check for errors
- Verify backend is running on `http://localhost:8000`

## 📚 Need More Help?

See `CONTACT_FORM_SETUP.md` for detailed troubleshooting

---

**You're all set!** Your contact form is ready to use. 🎉
