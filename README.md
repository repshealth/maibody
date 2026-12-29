# MAI Body

Waitlist landing page for the new MAI Body website.

- `index.html` landing page with the waitlist form (name, email, phone)
- `thank-you.html` shown after a successful signup
- `styles.css` shared styles
- `images/` photography
- `coaching/` 1-1 coaching register-your-interest page (REPS application form embed)
- `rewire-you/` Rewire You 28-day challenge early bird pre-registration page and its thank-you page (signups go to the same Google Sheet, tagged "Rewire You early bird" in the Page column)
- `rewire-you/join/` Rewire You sales page with the app feature showcase and checkout (paste the two checkout links into CHECKOUT near the bottom of the page)

## Where signups go

Both forms send each signup to two places:

- **REPS CRM** (`https://repshealthgrowth.com/api/forms`, client `mai-body`): the waitlist arrives as a lead from "MAI Body waitlist" and the Rewire You page as a pre-registration from "Rewire You early bird".
- **Google Sheet**, through the Apps Script below.

## Connecting the form to Google Sheets

1. Open the waitlist Google Sheet, go to Extensions > Apps Script.
2. Replace everything in `Code.gs` with `google-sheets/Code.gs` from this repo and save.
3. Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone. Deploy and approve the permissions.
4. Copy the Web app URL (ends in `/exec`) into `WAITLIST_ENDPOINT` in `index.html`.

Each signup adds a row to a `Waitlist` tab (created automatically) with timestamp, name, email, phone and page URL. After editing the script later, use Deploy > Manage deployments > Edit > New version so the same URL picks up the change.
