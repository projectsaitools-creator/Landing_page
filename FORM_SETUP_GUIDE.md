# 📝 Form Data Storage Setup Guide

Your contact form is now ready to save user data! Here are the **3 best options** to choose from:

## 🏆 **Option 1: Airtable (Recommended)**

### Why Airtable?
- ✅ **Easiest setup** - no backend coding needed
- ✅ **Beautiful interface** for managing leads
- ✅ **Free tier**: 1,200 records/month
- ✅ **Email notifications** when someone submits
- ✅ **Built-in CRM features**

### Setup Steps:
1. **Create Airtable Account**: Go to [airtable.com](https://airtable.com)
2. **Create New Base**: Name it "Academic Projects Enquiries"
3. **Create Table**: Name it "Enquiries" with these fields:
   - `Full Name` (Single line text)
   - `Email` (Email)
   - `Degree` (Single line text)
   - `Branch` (Single line text)
   - `Domain` (Single line text)
   - `Message` (Long text)
   - `Timestamp` (Date)
   - `Source` (Single line text)
4. **Get API Credentials**:
   - Go to [airtable.com/create/tokens](https://airtable.com/create/tokens)
   - Create new token with `data.records:write` permission
   - Copy your Base ID from the URL
5. **Set Environment Variables**:
   ```bash
   # Create .env.local file in your project root
   AIRTABLE_API_KEY=your_token_here
   AIRTABLE_BASE_ID=your_base_id_here
   AIRTABLE_TABLE_NAME=Enquiries
   ```

---

## 🥈 **Option 2: Google Sheets (Free & Simple)**

### Why Google Sheets?
- ✅ **Completely free**
- ✅ **Easy to view/manage data**
- ✅ **Email notifications** via Apps Script
- ✅ **Familiar interface**

### Setup Steps:
1. **Create Google Sheet**: 
   - Go to [sheets.google.com](https://sheets.google.com)
   - Create new sheet named "Academic Projects Enquiries"
   - Add headers: Timestamp, Full Name, Email, Degree, Branch, Domain, Message, Source
2. **Enable Google Sheets API**:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create new project or select existing
   - Enable Google Sheets API
   - Create credentials (API Key)
3. **Set Environment Variables**:
   ```bash
   GOOGLE_SHEETS_API_KEY=your_api_key_here
   GOOGLE_SHEET_ID=your_sheet_id_from_url
   ```

---

## 🥉 **Option 3: EmailJS (Simplest)**

### Why EmailJS?
- ✅ **Sends data directly to your email**
- ✅ **No database needed**
- ✅ **Instant notifications**
- ✅ **Very easy setup**

### Setup Steps:
1. **Create EmailJS Account**: Go to [emailjs.com](https://emailjs.com)
2. **Connect Email Service**: Gmail, Outlook, etc.
3. **Create Email Template**:
   ```
   Subject: New Academic Project Enquiry
   
   Name: {{full_name}}
   Email: {{email}}
   Degree: {{degree}}
   Branch: {{branch}}
   Domain: {{domain}}
   Message: {{message}}
   Timestamp: {{timestamp}}
   ```
4. **Get Credentials**: Service ID, Template ID, Public Key
5. **Set Environment Variables**:
   ```bash
   EMAILJS_SERVICE_ID=your_service_id
   EMAILJS_TEMPLATE_ID=your_template_id
   EMAILJS_PUBLIC_KEY=your_public_key
   ```

---

## 🚀 **Quick Start (Recommended: Airtable)**

1. **Sign up for Airtable** (free)
2. **Create the table** with fields mentioned above
3. **Get your API credentials**
4. **Create `.env.local` file** in your project root:
   ```bash
   AIRTABLE_API_KEY=your_token_here
   AIRTABLE_BASE_ID=your_base_id_here
   AIRTABLE_TABLE_NAME=Enquiries
   ```
5. **Restart your development server**:
   ```bash
   npm run dev
   ```

## ✅ **Testing**

1. Fill out the contact form on your website
2. Submit the form
3. Check your Airtable/Google Sheets/Email for the new entry
4. You should see success message: "✅ Thank you! We'll get back to you within 24 hours."

## 🔧 **Troubleshooting**

- **Form not submitting?** Check browser console for errors
- **Data not saving?** Verify your environment variables are correct
- **API errors?** Check your credentials and permissions

## 📊 **Data Management**

Once set up, you'll be able to:
- View all enquiries in a beautiful interface
- Export data to CSV/Excel
- Set up email notifications for new submissions
- Track conversion rates and popular domains
- Follow up with potential customers

---

**Need help?** The form will automatically try Airtable first, then fallback to Google Sheets, then EmailJS if the others fail.
