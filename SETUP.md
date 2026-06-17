# 334 Marine booking page — setup

## What this is
- `index.html` — the public customer booking page (live pricing, date/time, location, confirm).
- `Code.gs` — a Google Apps Script that catches each booking and logs it to your master sheet (a new **"Online Bookings"** tab — your Job Log isn't touched).

## Step 3 — connect bookings to your sheet (you do this once)

1. Open your **334 Marine master** sheet in Google Sheets.
2. **Extensions → Apps Script.**
3. Select all the default code and delete it, then **paste the contents of `Code.gs`**. Click **Save** (💾).
4. Click **Deploy → New deployment.**
   - **Type:** gear icon → **Web app**
   - **Description:** `334 Marine bookings`
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**
   - Click **Deploy**, then **Authorize access** and allow it (it's your own script).
5. Copy the **Web app URL** it gives you (looks like `https://script.google.com/macros/s/AKfy.../exec`).
6. **Send Braxton that URL** — it goes into `BOOKING_ENDPOINT` at the top of `index.html`.

That's it. After the URL is in, every booking lands on the **Online Bookings** tab automatically.

> Tip: paste the Web app URL into a browser — you should see
> `{"status":"ok","message":"334 Marine booking endpoint is live."}`. That confirms it's working.

## Step 4 — going live on the web
Handled separately (GitHub Pages) — you'll get a public link you can share or add to 334marine.com.

## Preview mode
Until the URL is filled in, the page works fully as a preview — it just shows the
"You're booked!" confirmation without saving. Safe to share for feedback.
