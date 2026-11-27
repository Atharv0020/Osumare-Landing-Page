# Osumare Full Project

Frontend + backend landing page project based on the Figma screenshots supplied in the conversation.

## Structure
- `frontend/` – responsive landing page, CSS, JavaScript, and `assets/osumare-logo.svg`
- `backend/` – Express API, MongoDB contact storage, Gmail notification

## Backend setup
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then add your own:
- `MONGO_URI` – MongoDB Atlas connection string
- `GMAIL_USER` – Gmail sender account
- `GMAIL_APP_PASSWORD` – Google App Password (not your normal Gmail password)
- `CONTACT_RECEIVER_EMAIL` – inbox for enquiries
- `CLIENT_ORIGIN=http://localhost:5500`

Start:
```bash
npm run dev
```
Health check: http://localhost:5000/api/health

## Frontend setup
Open a second terminal:
```bash
cd frontend
npx serve -l 5500 .
```
Visit http://localhost:5500

Contact form submits to `POST http://localhost:5000/api/contact`. Messages are stored in MongoDB. If Gmail settings are configured, an email notification is sent too.

## Security
Never share or commit `.env`. Do not place MongoDB or Gmail credentials in frontend code. Use a Google App Password with 2-Step Verification enabled.

## Logo and fidelity
An Osumare-style SVG wordmark has been included and used in the header and footer. It is a recreated vector mark, not an official exported brand file. Some hero/section illustrations and testimonial media are CSS placeholders; use original Figma exports for exact asset matching.
