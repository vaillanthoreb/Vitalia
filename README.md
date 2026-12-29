# Vitalia • mobile demo

Use fictional information only. Everything resets when the app reloads. Camera capture uses the device camera and may leave cached images on the device. The browser uses an image chooser. No OCR, authentication, database, verified guardianship, hospital connection or actual disclosure is implemented. Consent and expiry simulate a single local grant per document. Sample sizes and profiles are fictional.

## Start

Use Node 22 or 24 with npm. Run `npm ci` then `npm start` for Expo SDK 54. Use an SDK 54 compatible Expo client or an iOS development build on a Mac. Run `npm run preview` and open Vitalia.html in a browser for the standalone demo.

## Verify

Run `npm run check` and `npx expo export --platform ios`. For the browser smoke test install Python Playwright and Chromium with `python3 -m pip install playwright` and `python3 -m playwright install chromium`, then run `npm test`. CHROME optionally specifies a local browser executable.
