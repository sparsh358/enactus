# Contact Form Setup Guide

This guide will help you set up the improved contact form with email functionality.

## Overview

The contact form has been enhanced with:

- ✅ Form validation (client-side and server-side)
- ✅ Real-time error messages
- ✅ Email delivery to your inbox
- ✅ Database storage of all submissions
- ✅ Professional email templates
- ✅ Loading states and user feedback

## Backend Setup

### 1. Install Dependencies

First, ensure all Python dependencies are installed:

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Email

You need to set up email credentials in the `.env` file. Follow the steps based on your email provider:

#### Option A: Using Gmail (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account:
   - Go to [myaccount.google.com/security](https://myaccount.google.com/security)
   - Enable 2-Step Verification

2. **Generate App Password**:
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer"
   - Google will generate a 16-character password

3. **Update `.env` file** in the `backend` folder:
   ```
   SMTP_SERVER="smtp.gmail.com"
   SMTP_PORT="587"
   SENDER_EMAIL="your_email@gmail.com"
   SENDER_PASSWORD="your_16_char_app_password"
   RECIPIENT_EMAIL="enactusrajguru2025@gmail.com"
   ```

#### Option B: Using Other Email Providers

**Outlook/Hotmail:**

```
SMTP_SERVER="smtp.office365.com"
SMTP_PORT="587"
SENDER_EMAIL="your_email@outlook.com"
SENDER_PASSWORD="your_password"
RECIPIENT_EMAIL="enactusrajguru2025@gmail.com"
```

**Yahoo Mail:**

```
SMTP_SERVER="smtp.mail.yahoo.com"
SMTP_PORT="587"
SENDER_EMAIL="your_email@yahoo.com"
SENDER_PASSWORD="your_password"
RECIPIENT_EMAIL="enactusrajguru2025@gmail.com"
```

### 3. Start the Backend Server

```bash
cd backend
python server.py
```

Or with uvicorn:

```bash
uvicorn server:app --reload --port 8000
```

The server should be running at `http://localhost:8000`

## Frontend Setup

### 1. Update API Endpoint (if needed)

The contact form is configured to send to `http://localhost:8000/api/contact`

If your backend is running on a different URL (e.g., deployed), update:

- File: `frontend/src/pages/Contact.jsx`
- Line: Replace `http://localhost:8000` with your actual backend URL

### 2. Start the Frontend

```bash
cd frontend
npm start
```

## Testing the Contact Form

1. Navigate to the Contact page in your browser
2. Fill out the form with test data
3. Click "Send Message"
4. You should see:
   - A success toast notification
   - The form clears
   - An email arrives at `enactusrajguru2025@gmail.com`

## Form Features

### Client-Side Validation

- Name: Required, non-empty
- Email: Required, valid email format
- Subject: Required, non-empty
- Message: Required, at least 10 characters

### Error Messages

- Real-time validation with helpful error messages
- Red border on invalid fields
- Clear visual feedback

### User Experience

- Loading state with spinner while sending
- Toast notifications for success/error
- Automatic form reset on successful submission

## Email Content

When a message is received, you'll get an email with:

- Sender's name and email address
- The subject line
- The full message
- Professional HTML formatting
- Reply-To address set to sender's email

## Database Storage

All messages are also stored in MongoDB with:

- Unique ID
- Name, Email, Subject, Message
- Timestamp
- Collection: `contact_messages`

## Troubleshooting

### Email Not Sending

1. **Check .env file**:
   - Ensure all email variables are set correctly
   - Check for typos in email addresses
   - Verify password is correct (use app-specific password for Gmail)

2. **Check server logs**:
   - Look for error messages in the terminal running the backend
   - Error messages will show why email failed to send

3. **Firewall/Network Issues**:
   - Ensure your network allows SMTP connections on port 587
   - Check if your ISP blocks SMTP

### Form Not Submitting

1. **Check browser console**:
   - Press F12, go to Console tab
   - Look for error messages

2. **Verify backend is running**:
   - Ensure `http://localhost:8000/api/contact` is accessible
   - Try visiting in browser: `http://localhost:8000/api/`

3. **CORS Issues**:
   - Backend should have CORS enabled for your frontend URL
   - Check `.env` file: `CORS_ORIGINS` setting

## File Changes Summary

- ✅ `backend/server.py` - Added contact endpoint and email functionality
- ✅ `backend/.env` - Added email configuration variables
- ✅ `backend/requirements.txt` - Added pydantic[email] for validation
- ✅ `frontend/src/pages/Contact.jsx` - Complete redesign with validation and API integration

## Environment Variables Explained

```
MONGO_URL          - MongoDB connection string
DB_NAME            - Database name
CORS_ORIGINS       - Allowed frontend origins
SMTP_SERVER        - SMTP server address (smtp.gmail.com for Gmail)
SMTP_PORT          - SMTP port (usually 587 for TLS)
SENDER_EMAIL       - Email account to send FROM
SENDER_PASSWORD    - Password or app-specific password
RECIPIENT_EMAIL    - Where to send contact form submissions
```

## Next Steps

- [ ] Set up email credentials in `.env`
- [ ] Install backend dependencies
- [ ] Start backend server
- [ ] Start frontend
- [ ] Test the contact form
- [ ] Check email inbox for test message
- [ ] Monitor server logs for any issues

## Support

If you encounter issues:

1. Check the server logs for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running
4. Check that ports 3000 (frontend) and 8000 (backend) are available
