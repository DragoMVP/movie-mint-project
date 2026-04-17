# Deploy MovieMint

## Recommended setup

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

This project already includes a [render.yaml](/C:/Users/Divyansh/OneDrive/Documents/New%20project/render.yaml) blueprint for Render.

## Before deploying

1. Push this project to GitHub.
2. Create a MongoDB Atlas cluster and copy its connection string.
3. Replace `<password>` in the Atlas connection string with your database user's password.

Official references:

- Render web services: https://render.com/docs/web-services
- Render static sites: https://render.com/docs/static-sites
- MongoDB Atlas cluster setup: https://www.mongodb.com/quickstart/free-atlas-cluster

## Deploy on Render

1. In Render, choose `New +` -> `Blueprint`.
2. Connect your GitHub repo.
3. Render will detect `render.yaml` and create:
   - `moviemint-backend`
   - `moviemint-frontend`
4. Fill these required environment variables for the backend:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL`
5. Fill this required environment variable for the frontend:
   - `VITE_API_URL`

## Exact env values

Backend:

```env
NODE_ENV=production
PORT=10000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/movie-booking?retryWrites=true&w=majority
JWT_SECRET=change-this-to-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-frontend-domain.onrender.com
PAYMENT_PROVIDER=mock
SEAT_LOCK_MINUTES=10
```

Frontend:

```env
VITE_API_URL=https://your-backend-domain.onrender.com/api
```

## After deploy

1. Open the backend service shell or use your local machine with the production `MONGO_URI`.
2. Run the seed script once:

```bash
cd backend
npm run seed
```

3. Open the frontend URL and test:
   - register/login
   - admin login
   - movie browsing
   - booking flow

## Important note

After the frontend is created, copy its real Render URL into the backend `CLIENT_URL`.
After the backend is created, copy its real Render URL into the frontend `VITE_API_URL`.
Then redeploy both services once so CORS and API calls match correctly.
