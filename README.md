# PWD Works: Android app for managing PWD projects

An offline project manager for Public Works Department engineers. Everything is stored on the phone; no account or server is needed.

## Features

- **Works register**: name, work ID or head of account, category, division, contractor (tap to call), agreement number, AA, TS and tender cost, start, stipulated and EOT dates, notes.
- **Dashboard**: total contract value, amount billed, delayed works, and works due within 30 days. Includes search and status filters.
- **Geotagging**: tag the site location by GPS, or paste "lat, long" from Google Maps. A map shows every work, colour-coded by status, with directions.
- **Stages and milestones**: standard templates for Road, Building, Bridge/Culvert, Water supply/Drainage and Other. AA → TS → tender → work order → execution stages → completion certificate → final bill. Weightages are editable, and the app calculates overall physical progress from them.
- **Progress updates**: each entry records the date, stage %, remarks, GPS location and photos. Every photo is **stamped with the work name, coordinates and time**, like a GPS-camera app.
- **Estimates**: item-wise entries (SOR ref, description, qty, unit, rate) with GST %, contingencies and lump sum. Supports original, revised, supplementary and deviation estimates, plus a tender vs estimate %. Exports to CSV/Excel.
- **Bills**: RA and final bills with MB reference and recoveries (SD, IT TDS, GST TDS, labour cess, royalty, other). One tap auto-fills deductions using rates you set. Tracks status from Draft through Submitted, Checked and Passed to Paid. Bills can have attachments, and the bill register exports to CSV.
- **Files**: upload drawings, agreements, MB scans, test reports and correspondence, sorted by category.
- **Progress rings**: physical, financial and time elapsed, with a warning when work falls behind schedule.
- **Share summary**: sends a progress note for the work to WhatsApp or email.
- **Backup and restore**: one JSON file containing all data, photos and files.

## Getting the APK (no Android Studio needed)

GitHub builds the APK for you for free:

1. Create a free account at github.com, then create a **New repository** (it can be private).
2. Tap **Add file → Upload files** and upload everything from this folder *except* `node_modules` and `android`.
   The `.github/workflows/build-apk.yml` file must keep that exact path. If the upload skips the hidden `.github` folder, use **Add file → Create new file**, type `.github/workflows/build-apk.yml` as the name, and paste in the contents.
3. Open the **Actions** tab. The "Build Android APK" job starts by itself and takes about 5 to 8 minutes.
4. Open the finished run, download **PWD-Works-APK** (a zip), and extract `PWD-Works.apk`.
5. On the phone, open the APK and allow "Install unknown apps" when Android asks.
6. On first use, allow **Camera** and **Location** for geotagged photos.

### Or with Android Studio

```
npm install
npm run android
npx cap open android      # then Build → Build APK(s)
```

## Notes

- Data is stored only on the phone, so **use Settings → Export backup regularly** and keep the file on Drive or in email. Uninstalling the app deletes its data.
- Default deduction rates (SD 5%, IT 1%, GST TDS 2%, labour cess 1%) are only starting values. Set your state's current rates in Settings.
- The map needs internet for map tiles. Everything else works offline.
- Opening a PDF or other file uses Android's share sheet, so choose your PDF viewer or Drive from there.
- This is a debug build, meant for personal use. Publishing on the Play Store would need a signed release build.
