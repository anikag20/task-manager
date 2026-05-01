# Task Management System

A full-stack task management application built with:

* Node.js (Express.js)
* EJS (Server-side rendering)
* PostgreSQL (Neon Cloud Database)
* Sequelize ORM
* Session-based authentication
* Railway Deployment

---

# 🚀 Getting Started

Follow these steps to run the project locally or deploy.

---

## 1. Clone the Repository

```bash
git clone <your-repo-url>
cd task-manager
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Setup Environment Variables

Create a `.env` file:

```bash
cp .env.example .env
```

Update `.env`:

```env
PORT=3000

# Neon PostgreSQL Database URL
DATABASE_URL=your_neon_database_url_here

SESSION_SECRET=your_super_secret_key
```

Example:

```env
DATABASE_URL=postgresql://username:password@host/dbname?sslmode=require
```

---

## 4. Run Migrations

```bash
npx sequelize-cli db:migrate
```

---

## 5. Seed Demo Data

```bash
npx sequelize-cli db:seed:all
```

---

## 6. Start the Server

```bash
npm start
```

---

## 7. Open in Browser

```
http://localhost:3000
```

---

# 🌐 Deployment (Railway + Neon)

This project is deployed using:

* **Railway** → Backend Hosting
* **Neon PostgreSQL** → Cloud Database

### Required Railway Environment Variables

Add these variables in Railway dashboard:

```env
DATABASE_URL=your_neon_database_url
SESSION_SECRET=your_secret_key
PORT=3000
NODE_ENV=production
```

---

# 🔐 Demo Credentials

### Admin

Email: [admin@test.com](mailto:admin@test.com)
Password: password123

### Member

Email: [member@test.com](mailto:member@test.com)
Password: password123

---

# 📊 Features

## Admin

* Create projects
* Create tasks
* Assign tasks to members
* Edit tasks
* Delete tasks
* View analytics dashboard

## Member

* View assigned tasks
* Update task status

---

# ⚙️ Available Scripts

```bash
npm start
npm run migrate
npm run seed
```

---

# ⚠️ Common Issues

## DATABASE_URL Not Found Error

Make sure `.env` contains:

```env
DATABASE_URL=your_neon_database_url
```

---

## SSL Connection Error (Neon)

Ensure Sequelize config includes:

```js
dialectOptions: {
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
}
```

---

## Tables Not Found

Run:

```bash
npx sequelize-cli db:migrate
```

---

## Demo Login Not Working

Run:

```bash
npx sequelize-cli db:seed:all
```

---

# 📁 Project Structure

```
src/
  config/
  controllers/
  middlewares/
  models/
  routes/
  services/
  views/
```

---

# 🧠 Notes

* Do NOT commit `.env`
* Use `.env.example`
* Uses session-based authentication (no JWT)
* Supports Neon PostgreSQL cloud database
* Ready for Railway deployment

---

# 👨‍💻 Author

**Anika Goel**
