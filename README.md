# 💻 Dynamic Personal Portfolio

A responsive personal portfolio website with an integrated admin dashboard, built using HTML, CSS, JavaScript, and Node.js. Showcase your profile, skills, projects, and achievements while managing portfolio content dynamically through a graphical interface.

## Features

- 👤 Personal profile and About section
- 💡 Dynamic skills display
- 🚀 Project showcase
- 🏆 Achievements section
- 🔐 Admin login authentication
- 📊 Admin dashboard for content management
- 📱 Responsive desktop and mobile design

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Node.js
- Express.js
- REST API
- JSON
- Render (Deployment)
- GitHub (Version Control)

## Run Locally

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install Node.js if it is not already installed.
4. Open the terminal inside the project folder.
5. Install dependencies:

   ```bash
   npm install
   ```

6. Start the application:

   ```bash
   npm start
   ```

7. Open `http://localhost:3000` in your browser.
8. Access the admin dashboard through the admin route.

## Project Structure

```text
portfolio-project/
├── public/
│   ├── index.html
│   ├── admin.html
│   ├── admin.js
│   ├── app.js
│   ├── style.css
│   └── login.html
├── server.js
├── package.json
├── README.md
└── .gitignore
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profile` | Retrieve profile information |
| PUT | `/api/profile` | Update profile information |
| GET | `/api/skills` | Retrieve skills |
| POST | `/api/skills` | Add a skill |
| PUT | `/api/skills/:id` | Update a skill |
| DELETE | `/api/skills/:id` | Delete a skill |
| GET | `/api/projects` | Retrieve projects |
| POST | `/api/projects` | Add a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |
| GET | `/api/achievements` | Retrieve achievements |
| POST | `/api/achievements` | Add an achievement |
| DELETE | `/api/achievements/:id` | Delete an achievement |

## Deployment

The application is deployed using [Render](https://render.com/) and the source code is hosted on GitHub.

- **Public Portfolio:** https://pooja-dynamic-portfolio.onrender.com
- **Admin Dashboard:** Available through the deployed application
- **Hosting:** Render
- **Repository:** GitHub

## Data Management

Portfolio content is managed using in-memory data structures on the backend. The public website and admin dashboard communicate with the same Express application through REST API endpoints.

No database is required.

## Future Improvements

- Persistent database integration
- Enhanced admin authentication
- Project filtering by technology
- Image uploads for projects
- Dark/light theme toggle
- Improved analytics in the admin dashboard

## Author

Pooja Shenoy
