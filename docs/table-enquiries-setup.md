# Lagos Landing table enquiries setup

Status: dedicated Sheet created, Apps Script web app deployed (Execute as Me / Anyone), ignored `.env.local` configured, and live save + retry dedupe + separate event dates verified on 2 December 2026. Do not reuse Solace’s Sheet, script, or secrets. Website production deploy and Vercel env remain separate user actions.

## Connected resources

- Script project: https://script.google.com/home/projects/1DJkTkvGtSdwx-SuWmXPGwrCpovIn8JuU6nqyP8ofDRNMHnUMBUhoXylv/edit
- Local source of truth: `google-apps-script/TableEnquiries.gs` (includes `setupLagosLanding` and `doPost`)
- Sheet: https://docs.google.com/spreadsheets/d/1KORa3XN4c8cM1_mDy_UIbJKq9z2jccgfYfc3kSeE3D0/edit
- Web app `/exec` URL is saved in ignored `.env.local`; keep the secret out of documentation and browser bundles.

## Google owner steps

1. Open the script project above while signed into the Google account that should own the Sheet.
2. Complete Google’s unverified-app authorization when prompted (Advanced → Go to … → Allow).
3. Replace cloud `Code.gs` with the full contents of `google-apps-script/TableEnquiries.gs`. Keep this project dedicated; never paste Solace’s guestlist script here.
4. Select `setupLagosLanding` → Run. If Script properties already contain `GIDICRUISE_ENQUIRIES_SHEET_ID`, the function logs the existing Sheet and does not create another.
5. From **Executions** / **Logs**, record the Sheet URL. Confirm a spreadsheet named “Lagos Landing table enquiries” with tab `Table Enquiries` and headers: `Timestamp`, `First Name`, `Last Name`, `Email`, `WhatsApp`, `Event Date`, `Table Preference`, `Source`, `Type`.
6. Project Settings → Script properties: copy `GIDICRUISE_ENQUIRIES_SECRET` (32+ characters). Do not put it in docs, commits, or browser bundles.
7. Deploy → New deployment → Web app → Execute as **Me** → Who has access **Anyone** → Deploy. Copy the `/exec` URL.
8. In ignored `.env.local` (and later the production host, as a separate deploy action):

```bash
GIDICRUISE_ENQUIRIES_URL=<web app /exec URL>
GIDICRUISE_ENQUIRIES_SECRET=<same Script Property>
```

## Verification after authorization

Submit a unique December 16 test enquiry from `/` (table enquiry section) using your own contact data. Confirm success only after one Sheet row exists with Source `gidicruise-website`, Type `table-enquiry`, and Event Date `2026-12-16`. Retry the same email with different case/whitespace; the row count must stay unchanged. December 21 payloads must be rejected. Formula-like names and `+` WhatsApp numbers must store as text. Wrong secret, missing config, and invalid payloads must fail without success UI.

Automated tests (`tests/apps-script.test.mjs`, `tests/table-enquiries.test.mjs`) use a simulated runtime and mocked network; they cannot confirm live Google persistence.

Apps Script web apps and locks: https://developers.google.com/apps-script/guides/web
