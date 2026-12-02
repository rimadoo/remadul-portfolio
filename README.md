# MD REMADUL ISLAM — Full-Stack Portfolio (Frontend + Backend + MongoDB)

## Folder Structure
- `frontend/` — React.js + Tailwind CSS UI (deploy on **Vercel**)
- `backend/` — Node.js + Express.js + MongoDB Mongoose API (deploy on **Render** or run locally)

## 1. Run Backend (Terminal 1 in VS Code)
```bash
cd backend
npm install
# Create .env from .env.example and paste your MongoDB Atlas MONGO_URI
npm run dev
```

## 2. Run Frontend (Terminal 2 in VS Code)
```bash
cd frontend
npm install
npm run dev
```

## 3. Add Your Round Profile Photo
Place your photo inside `frontend/public/profile.jpg` and set `avatarUrl: '/profile.jpg'` inside `PORTFOLIO_CONFIG` in `frontend/src/App.jsx`.

## 4. See Who Texted You
- Check your **MongoDB Atlas -> Browse Collections -> portfolioDB -> messages**
- Or visit `http://localhost:5000/api/contact?key=YOUR_ADMIN_KEY` in your browser!
