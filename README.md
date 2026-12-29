# PIXORA – Connect. Share. Express.

Production-style Instagram-inspired MERN social platform using vanilla HTML/CSS/JavaScript, Express, MongoDB/Mongoose, JWT, bcrypt, and Cloudinary.

## Structure
- `frontend/` – React 19 + React Router + Tailwind CSS 4 Vite application.
- `backend/` – Express server, Mongoose models, controllers, routes, middleware, Cloudinary upload, password reset email.

## Install
1. Install Node.js 18+.
2. `cd backend && npm install`
3. Copy `.env.example` to `.env` and fill values.
4. Start MongoDB Atlas cluster and add its connection URI.
5. Configure Cloudinary and SMTP credentials.
6. `npm run dev`
7. `cd ../frontend && npm install && npm run dev`

## Environment
- `MONGO_URI` – MongoDB Atlas connection string.
- `JWT_SECRET` – long random secret.
- `JWT_EXPIRE` – e.g. `7d`.
- `CLIENT_URL` – frontend origin, e.g. `http://localhost:5500`.
- `CLOUDINARY_*` – Cloudinary account credentials.
- `SMTP_*` – SMTP host, port, user, password and from address.

## MongoDB Atlas
Create a cluster, database user, and network access entry. In Atlas, copy the Node.js connection string, replace username/password, and append database name `pixora`.

## Cloudinary
Create a Cloudinary account, copy cloud name/API key/API secret into `.env`. Uploaded post/profile images are stored in the `pixora` folder.

## Local development
- Backend: `cd backend && npm run dev`
- Frontend: `cd frontend && npm run dev`
- Frontend production build: `cd frontend && npm run build`
- API: `http://localhost:5000/api`
- Health: `http://localhost:5000/api/health`
- Frontend: `http://localhost:5500`

## API
Authentication: register, login, logout, me, forgot, reset.
Users: get profile, edit profile, search, followers/following, follow/unfollow.
Posts: create/list/feed/get/update/delete/like/unlike.
Comments: add/list/delete.
Notifications: list/read.

## Testing
`cd backend && npm test`
The test command runs Jest. For a complete live API test, use MongoDB Atlas credentials and a tool such as Postman/Thunder Client. Authenticate with `/api/auth/register`, copy the returned token, and send `Authorization: Bearer <token>` for protected routes.

## Deployment
- Render: create Web Service from `backend/`, build `npm install`, start `npm start`, set all `.env` variables.
- Vercel: deploy `frontend/` as a Vite project. Set `VITE_API_URL=https://your-render-service.onrender.com/api` in Vercel environment variables.
- Set `CLIENT_URL` to deployed frontend origin and enable that origin in CORS.
- Use a production SMTP provider and strong random JWT secret.
