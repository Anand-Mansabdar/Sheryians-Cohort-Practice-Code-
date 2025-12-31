# Social Media Frontend (Vite + React + Tailwind)

This frontend is pre-wired to your backend from **"9 - Social Media Implementation"**.

## ✅ What works
- Register (`POST /api/auth/register`)
- Login (`POST /api/auth/login`) — sets `token` cookie via backend
- Create Post (`POST /api/posts`) — uploads an image (field name: `image`) and displays the generated caption & image URL

## 🏃‍♂️ Run Frontend
```bash
cd social-media-frontend
npm install
npm run dev
```
Open http://localhost:5173

## 🔌 Backend
Start your backend:
```bash
cd ../backend
npm install
node server.js
```
(Your backend listens on http://localhost:3000)

## 🔁 Integration Details
- The frontend uses a **Vite dev proxy** so all requests to `/api/*` are proxied to `http://localhost:3000`.
- `axios` is configured with `withCredentials: true` to carry cookies.
- No extra CORS changes are required while using Vite proxy.

### If you serve frontend from a different origin (not using Vite proxy):
Add CORS to your backend `src/app.js`:
```js
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```
And install it:
```bash
npm i cors
```

## 🔐 Auth
The backend sets an httpOnly cookie named `token` after login. The frontend keeps a simple client-side session in `localStorage` with the returned user object. Protected routes (like `/create`) require that.

## 📦 Build
```bash
npm run build
npm run preview
```

## 📁 File upload
`CreatePost` sends `multipart/form-data` with field name **image** (as expected by your `multer.single("image")`).