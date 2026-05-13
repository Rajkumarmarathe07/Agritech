# Deploy This Project

This project is easiest to deploy with:

- Frontend: Vercel
- Backend: Render Web Service
- Database: MongoDB Atlas

## 1. Push code to GitHub

Push the whole project to a GitHub repository.

## 2. Create MongoDB Atlas

1. Create a free Atlas cluster.
2. Create a database user.
3. Add your IP in Atlas Network Access.
4. Copy the driver connection string.
5. Replace the database name with `agritech`.

Example:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.example.mongodb.net/agritech?retryWrites=true&w=majority
```

Official docs:

- https://www.mongodb.com/docs/current/reference/connection-string/
- https://www.mongodb.com/docs/atlas/security/ip-access-list/

## 3. Move your local database to Atlas

From your local machine:

```powershell
mongodump --db agritech --out dump
mongorestore --uri "YOUR_ATLAS_CONNECTION_STRING" dump/agritech
```

## 4. Deploy backend to Render

In Render:

1. Click `New` -> `Web Service`
2. Connect your GitHub repo
3. Set:

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`

Add these environment variables:

- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

Set `CLIENT_URL` to your final frontend URL, for example:

```text
https://your-frontend-name.vercel.app
```

Render docs:

- https://render.com/docs/web-services/

## 5. Deploy frontend to Vercel

In Vercel:

1. Import the same GitHub repo
2. Use the repo root as the project root
3. Set:

- Build Command: `npm run build`
- Output Directory: `dist`

Add this environment variable:

- `VITE_API_URL`

Set it to your deployed Render backend URL, for example:

```text
https://your-backend-name.onrender.com
```

`vercel.json` is already included to rewrite app routes like `/signup` and `/marketplace` to `index.html`.

Official docs:

- https://vite.dev/guide/static-deploy
- https://vercel.com/docs

## 6. Test production

After both deployments finish, test:

- signup
- login
- marketplace
- tools
- dealerships

If signup fails:

- verify `VITE_API_URL`
- verify `CLIENT_URL`
- verify Atlas IP access list
- verify Atlas DB user credentials
