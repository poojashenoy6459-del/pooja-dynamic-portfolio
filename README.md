# Dynamic Portfolio + Admin Dashboard

A beginner-friendly portfolio website and admin panel using HTML, CSS, vanilla JavaScript, Node.js and Express. No database is required; the backend stores data in memory.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open terminal and run `npm install`.
4. Run `npm start`.
5. Visit http://localhost:3000 (portfolio) and http://localhost:3000/admin.html (admin).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/profile` | Read profile |
| PUT | `/api/profile` | Update profile |
| GET | `/api/projects` | Read projects |
| POST | `/api/projects` | Add project |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |
| GET | `/api/skills` | Read skills |
| POST | `/api/skills` | Add skill |
| PUT | `/api/skills/:id` | Update skill |
| DELETE | `/api/skills/:id` | Delete skill |
| GET | `/api/achievements` | Read achievements |
| POST | `/api/achievements` | Add achievement |
| DELETE | `/api/achievements/:id` | Delete achievement |

## Architecture
The public page and admin page are static frontend files served by Express. Both call the same REST API. The API returns JSON and uses HTTP methods for CRUD operations. The dashboard uses forms to create and edit content. Public-page rendering updates from API data.

## Limitations
- Data is stored in memory and is reset whenever the server restarts.
- Admin route is not protected by authentication; do not expose it for production use without adding access control.
- This is a learning/demo project; add persistent storage, security and deployment configuration for production.

## Deployment
Deploy as a Node.js service on Render, Railway or a similar platform. Set the start command to `npm start`. On Render, use a Web Service, connect your GitHub repo, set build command `npm install`, start command `npm start`. Keep the server's `PORT` environment variable handling (already included). Because data is in-memory, content resets after service restarts/redeploys.


## Admin authentication

The admin dashboard is protected by a server-side session. Configure these environment variables in your hosting provider (Render → your service → Environment):

- `ADMIN_USERNAME`: your chosen admin username
- `ADMIN_PASSWORD`: a long, unique password (do not commit it to GitHub)
- `SESSION_SECRET`: a long, random secret used to sign sessions (do not commit it to GitHub)
- `NODE_ENV`: set to `production` on Render

After deploying, visit `/login.html`. Successful login redirects to `/admin.html`. The dashboard page and all API write operations require an authenticated session; public GET API endpoints remain available to the portfolio. The session cookie is HttpOnly, Secure in production, and SameSite Strict.

For this small demonstration the default Express in-memory session store is used. It is not suitable for a high-traffic production application and sessions may be lost when the service restarts. The portfolio content itself is also stored in memory and resets on server restart.
