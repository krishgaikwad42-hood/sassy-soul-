# Google Cloud + Drive Setup Guide

## Overview

The integration uses a **Service Account** to access Google Drive server-side.
Your private key **never** touches the browser. All Drive API calls happen
inside Next.js API routes on Vercel.

## 1. Create Google Cloud Project

1. Go to https://console.cloud.google.com
2. Click the project dropdown → **New Project**
3. Name: `sassy-soul-photofilms` (or similar)
4. Click **Create**

## 2. Enable Google Drive API

1. In your project, go to **APIs & Services** → **Library**
2. Search for **Google Drive API**
3. Click it → **Enable**

## 3. Create Service Account

1. Go to **APIs & Services** → **Credentials**
2. Click **+ Create Credentials** → **Service Account**
3. Name: `sassy-soul-drive-reader`
4. Description: `Read access to wedding media folders`
5. Click **Create and Continue**
6. **Role**: Skip (click Continue) — we'll use folder-level sharing instead
7. Click **Done**

## 4. Download Service Account Key

1. Click on your new service account email
2. Go to the **Keys** tab
3. Click **Add Key** → **Create new key**
4. Choose **JSON** format
5. Click **Create** — JSON file downloads automatically

⚠️ **Keep this JSON file secure. Never commit it to git.**

From the JSON file, you need:
- `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `private_key` → `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`

## 5. Share Your Drive Folder with Service Account

1. Open Google Drive
2. Navigate to your wedding media folder (e.g., the folder containing Paresh & Kinjal)
3. Right-click → **Share**
4. Enter the service account email: `sassy-soul-drive-reader@yourproject.iam.gserviceaccount.com`
5. Set permission to **Viewer** (read-only is sufficient)
6. Click **Share**
7. Copy the folder ID from the URL:
   - URL: `https://drive.google.com/drive/folders/1UhvpKmximz4IVAb7F1VAwSktg5uW9D30`
   - Folder ID: `1UhvpKmximz4IVAb7F1VAwSktg5uW9D30`

## 6. Add Environment Variables

Add to `.env.local` (and Vercel environment variables):

```
GOOGLE_SERVICE_ACCOUNT_EMAIL=sassy-soul-drive-reader@yourproject.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIE...\n-----END RSA PRIVATE KEY-----\n"
GOOGLE_DRIVE_ROOT_FOLDER_ID=1UhvpKmximz4IVAb7F1VAwSktg5uW9D30
```

> **Note on private key formatting:** In `.env.local`, the key must be on one line
> with literal `\n` characters (not actual newlines). Most JSON keys already have
> this format. If you get auth errors, verify the key has `\n` escapes.

## 7. Test Drive Integration

After setting credentials and running the app:

1. Go to `/admin`
2. Click **Weddings** → open a wedding
3. Enter your Drive folder ID in the **Google Drive** field
4. Click **Connect Drive**
5. Click **Sync Now**
6. Verify files appear in the media section

## 8. Folder Structure Recommendation

Organise your Drive like this for automatic category detection:

```
Your Root Folder (share this with service account)
├── Paresh & Kinjal/
│   ├── Haldi/
│   │   ├── photo1.jpg
│   │   └── photo2.jpg
│   ├── Mehendi/
│   ├── Wedding/
│   ├── Reception/
│   ├── Couple Portraits/
│   └── Videos/
│       ├── highlight.mp4
│       └── full-film.mp4
└── Another Couple/
    └── ...
```

The sync system will automatically detect subfolders and use them as categories.

## Security Notes

- Service account has **read-only** access — it cannot modify your Drive
- Private key is stored in Vercel environment variables, never in code
- API calls are made server-side only — the key is never sent to browsers
- Thumbnail URLs are proxied through `/api/drive/thumbnail` to avoid CORS issues

## Troubleshooting

| Issue | Solution |
|---|---|
| "No files found" | Verify service account email is shared on the folder |
| "Permission denied" | Check folder sharing — service account must be a Viewer |
| "Invalid credentials" | Verify `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` has correct `\n` escaping |
| "Drive API not enabled" | Enable Google Drive API in Google Cloud Console |
| Thumbnails not loading | Check `/api/drive/thumbnail?fileId=...` returns 200 |
