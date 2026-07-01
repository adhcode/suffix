# Email API Setup

## Overview
The email functionality uses Next.js API routes located in `app/api/mail/`:
- `/api/mail/inbox` - Fetches emails via IMAP
- `/api/mail/send` - Sends emails via SMTP

## Configuration

### IMAP/SMTP Server Settings
Currently configured for Mailbux (my.mailbux.com):
- **IMAP Host**: my.mailbux.com
- **IMAP Port**: 993 (TLS)
- **SMTP Host**: my.mailbux.com  
- **SMTP Port**: 587 (TLS)

### Authentication
Credentials are passed via headers:
- `userEmail`: The email address (e.g., shade@vibeafrique.com)
- `userPassword`: The email account password

**Note**: In production, use proper authentication (JWT, sessions, etc.) instead of passing credentials in headers.

## Testing

### Prerequisites
1. Valid email account on your IMAP/SMTP server
2. Update credentials in `app/page.tsx` (lines 14-15) and `app/components/mail/compose-modal.tsx` (lines 26-27)

### Running the Application
```bash
npm run dev
```

The application will start on http://localhost:3000

## Troubleshooting

### "Connection Sync Failed"
- Check that IMAP credentials are correct
- Verify IMAP server is accessible (my.mailbux.com:993)
- Check firewall/network settings
- Verify the email account exists and is active

### "Delivery failed"
- Check SMTP credentials
- Verify SMTP server is accessible (my.mailbux.com:587)
- Check if port 587 is allowed through firewall
- Ensure TLS is supported by your server

### For Other Email Providers
Update the server settings in:
- `app/api/mail/inbox/route.ts` (lines 22-27)
- `app/api/mail/send/route.ts` (lines 32-37)

**Common settings:**
- Gmail: imap.gmail.com:993, smtp.gmail.com:587
- Outlook: outlook.office365.com:993, smtp.office365.com:587
- Yahoo: imap.mail.yahoo.com:993, smtp.mail.yahoo.com:587
