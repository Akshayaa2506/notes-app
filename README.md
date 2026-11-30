# Notes App (React + Tailwind CSS frontend)

Frontend for the Notes API: sign up, log in, then add, edit and delete your own notes.

## Run
1. Start the Notes API first (`npm run dev` in the `notes-api` folder, running on http://localhost:5000).
2. In this folder:
```
npm install
npm run dev
```
Open http://localhost:5173

If your API is on a different address, copy `.env.example` to `.env` and change `VITE_API_URL`.

## Push to GitHub
```
git init
git add .
git commit -m "Add Notes App frontend"
git branch -M main
git remote add origin https://github.com/Akshayaa2506/notes-app.git
git push -u origin main
```
