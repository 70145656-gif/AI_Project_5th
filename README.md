# ScholarAI Pro

A lightweight Pakistan-focused university and scholarship discovery starter app. It uses plain HTML, CSS and JavaScript with a Node.js built-in HTTP server—no framework, build step, or npm dependencies required.

## Requirements
- Node.js 18 or newer
- A modern browser

## Run on Windows
1. Extract `scholarai-pro.zip`.
2. Open PowerShell in the extracted `scholarai-pro` folder.
3. Run:

```powershell
node server.js
```

4. Open <http://localhost:3000>.

No `npm install` is required.

## Enable Gemini AI (optional)
1. Copy `.env.example` and rename the copy to `.env`.
2. Get a Gemini API key from <https://aistudio.google.com/app/apikey>.
3. Put the key after `GEMINI_API_KEY=` in `.env`.
4. Restart the server (`Ctrl+C`, then `node server.js`).

The key is read by the Node server and is not included in browser JavaScript. Never commit `.env` to GitHub.

If the chosen Gemini model is unavailable to your API key, change `GEMINI_MODEL` in `.env` to a model currently listed in your Google AI Studio account.

## What's included
- Responsive premium dark dashboard
- University directory with text, public/private sector, province and city filters
- Student profile saved in browser storage and summarized on the dashboard
- Dark/light theme toggle with saved preference
- Illustrative campus imagery on university cards
- Marks-based indicative discovery tool
- Scholarship discovery cards
- Profile-based discovery shortlist with field, marks, province and city filters
- ScholarAI chat endpoint with Gemini integration or safe demo response
- Health endpoint at `/api/health`

## Important data note
The included university and scholarship entries are a starter/demo directory, not a complete or live-verified national database. Campus images are illustrative stock imagery, not verified photographs of each named campus. Fees, admissions, programs, eligibility and deadlines are intentionally not fabricated. Verify details on official institution/provider websites before making decisions.

## Next development steps
- Connect Supabase Auth and PostgreSQL, then move directory data into database tables.
- Add an admin-only data management workflow and source/last-verified fields.
- Import and verify HEC-recognized institutions and current scholarship opportunities.
- Add proper program-level eligibility rules, entry-test requirements and admission-cycle dates.
- Add user accounts, saved items, notifications and production deployment configuration.

## Free-tier note
This starter can be run locally without paid services. Gemini and Supabase have plan limits and terms that may change; check current provider quotas. Vercel static hosting is not configured in this starter because the Node API server needs a compatible Node hosting target or a separate serverless deployment adaptation.
