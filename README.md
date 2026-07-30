# Full-Stack Personal Portfolio Application

A modern, full-stack personal portfolio application built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

## 🚀 Tech Stack

- **Frontend**: HTML5, CSS3 (Modern Glassmorphism & Custom Properties), Vanilla JavaScript (ES6+, Async Fetch API, Dynamic DOM Manipulation).
- **Backend**: Node.js, Express.js (REST API Architecture, CORS, Body-Parser Middleware).
- **Database**: MongoDB & Mongoose Object Data Modeling (ODM) with automatic initial seed data and in-memory fallback.
- **Deployment Ready**: Configured for Vercel (`vercel.json`), Render/Heroku (`Procfile`), and environment variables (`.env.example`).

---

## 🛠️ Features

1. **Dynamic Project Gallery**: Projects are retrieved dynamically from the backend REST API (`/api/projects`).
2. **Interactive Database Operations**:
   - Add new projects directly to the MongoDB database via the UI form.
   - Delete projects dynamically with live UI updates.
3. **Responsive & Modern Design**:
   - Glassmorphic navigation header.
   - Dark theme aesthetic with vibrant gradient highlights.
   - Responsive flexbox and CSS grid layouts.
4. **Resilient Architecture**:
   - Automatic seeding of sample projects when database is empty.
   - In-memory fallback mode when running without a local MongoDB instance.

---

## 📂 Project Structure

```text
portfolio/
├── models/
│   └── Project.js         # Mongoose schema for Project documents
├── public/
│   ├── index.html         # Frontend structure & semantic HTML5
│   ├── style.css          # Design system, glassmorphism, responsive styles
│   └── app.js             # Client-side API fetching & DOM interactions
├── server.js              # Express REST API, MongoDB connection & seed logic
├── package.json           # Dependencies & run scripts
├── .env.example           # Environment variable template
├── vercel.json            # Deployment configuration for Vercel
├── Procfile               # Deployment configuration for Render/Heroku
└── README.md              # Documentation
```

---

## 💻 Local Setup & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update `MONGODB_URI` with your MongoDB connection string (e.g., MongoDB Atlas).

### 3. Run the Application
- **Development Mode**:
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm start
  ```

Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

---

## 🔗 REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/projects` | Fetch all portfolio projects (sorted by newest first) |
| **POST** | `/api/projects` | Create a new project document in MongoDB |
| **DELETE** | `/api/projects/:id` | Remove a project document by ID |

---

## 🌐 Deployment Instructions

### Deploying to Vercel
1. Push your repository to GitHub.
2. Log into [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Add your `MONGODB_URI` environment variable under **Environment Variables**.
5. Click **Deploy**. Vercel will auto-detect `vercel.json` and deploy the serverless app.

### Deploying to Render
1. Create a new **Web Service** on [Render](https://render.com).
2. Connect your GitHub repository.
3. Set Build Command: `npm install`
4. Set Start Command: `node server.js`
5. Add `MONGODB_URI` under **Environment Variables**.
6. Click **Create Web Service**.

---

## 🎯 Expected Learning Outcomes Achieved
- Integrated **Frontend (HTML/CSS/JS)** with **Backend (Node.js/Express)** via REST APIs.
- Modeled and persisted data using **MongoDB & Mongoose**.
- Handled error recovery, async data flow, and environment configurations for cloud deployment.
