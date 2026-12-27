# Academic Aid Ghana — Setup & Deployment Guide

## 1. Firebase Configuration (Connected)
This project is provisioned with:
- **Firebase Project ID**: `centered-collector-54flp`
- **Firestore Database ID**: `ai-studio-ab218861-9e83-410e-b911-6eeac8c53faf`
- **Configuration File**: `firebase-applet-config.json` (loaded by `src/lib/firebase.ts`)
- **Security Rules**: `firestore.rules` (deployed)
- **Schema Blueprint**: `firebase-blueprint.json`

### Administrator Access
- Sign in at `/admin` using Google Sign-In.
- The verified email `frankaboagye8777@gmail.com` is configured as the initial owner administrator in `firestore.rules`.
- To add extra administrators in Firestore, create a document at `/admins/{googleUserUid}` with:
  ```json
  {
    "email": "staff@example.com",
    "displayName": "Staff Name",
    "role": "admin",
    "createdAt": "<server timestamp>"
  }
  ```
- Review and harden `firestore.rules` before sharing the portal broadly.

## 2. Running Locally
```bash
npm install
npm run dev
```
The development server runs on `http://localhost:3000`.

## 3. Production Build
```bash
npm run build
```
Static production assets are generated inside `dist/`.

## 4. Custom Domain & HTTPS
1. Verify domain availability at a registrar before purchase:
   - First choice: `academicaidghana.com`
   - Alternative: `academicaidgh.com`
2. Publish your application via your hosting platform (e.g., AI Studio Publish, Firebase Hosting, or Cloud Run) which provisions managed TLS/HTTPS certificates automatically.
3. Point your DNS records (`A` / `CNAME` as provided by the host) to your deployed URL.
4. Add the live domain to **Firebase Console → Authentication → Settings → Authorized domains** so Google Sign-In works on `/admin`.
5. Update `sitemap.xml` and `robots.txt` if you choose a domain other than `academicaidghana.com`.

## 5. Pre-Launch Verification Checklist
- Confirm current official WAEC dates, fees, and eligibility rules before publishing any figures.
- Replace placeholder testimonial slots on the homepage with verified feedback only.
- Test one end-to-end submission on `/apply`, `/tuition-services`, `/biometric-services`, `/educational-guidance`, and `/contact`, then verify it appears in `/admin`.
- Delete test records from `/admin` before launch.
