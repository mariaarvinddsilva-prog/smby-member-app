# SMBY Member App

Expo React Native app for St. Mary's Basilican Youth.

This project is GitHub-ready, APK-build-ready, and Supabase-ready. It runs in demo mode by default, then switches to Supabase login automatically when you add environment variables.

## What's included

- Role-based login: Member, Executive, Admin
- Home dashboard
- Attendance screen
- Events screen
- Members directory
- Profile screen
- Digital membership ID card
- Admin dashboard
- Expo app icon, splash icon, adaptive Android icon
- EAS build config for APK and Play Store AAB
- Supabase starter client, storage adapter, and SQL schema
- GitHub Actions check workflow

## Run locally

```bash
npm install
npx expo start
```

Open the QR code with Expo Go.

Demo accounts:

| Role | Email | Password |
| --- | --- | --- |
| Member | john.paul@smby.org | member123 |
| Executive | anita.rodrigues@smby.org | exec123 |
| Admin | admin@smby.org | admin123 |

## Connect Supabase backend

1. Create a Supabase project.
2. Run `docs/supabase-schema.sql` in Supabase SQL Editor.
3. Copy `.env.example` to `.env`.
4. Add your Supabase URL and Publishable key:

```bash
EXPO_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_your_key_here"
```

5. Create users in Supabase Auth. Add user metadata such as:

```json
{
  "role": "admin",
  "full_name": "Admin User",
  "member_id": "SMBY-0001",
  "committee": "Executive",
  "position": "Admin"
}
```

Do not put Supabase Secret or service_role keys in this Expo app.

## Build Android APK for testing

```bash
npm install -g eas-cli
eas login
eas build:configure
npm run build:android:apk
```

This uses the `preview` profile in `eas.json` and produces an installable APK.

## Build for Play Store

```bash
npm run build:android:playstore
```

This produces an Android App Bundle (`.aab`) for Google Play Console.

## Push to GitHub

Create a new GitHub repository first, then run:

```bash
git init
git add .
git commit -m "Initial SMBY member app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Or use GitHub CLI:

```bash
gh auth login
gh repo create smby-member-app --private --source=. --remote=origin --push
```

## Useful commands

```bash
npm run doctor
npm run android
npm run web
```

## Notes

- App works in mock/demo mode without Supabase keys.
- Once `.env` has Supabase values, auth uses Supabase email/password login.
- GitHub Actions runs `npm ci` and `expo-doctor` on pushes and pull requests.
- Replace the generated icons in `assets/` with final SMBY brand icons before Play Store release.
