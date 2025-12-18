# TABLEFLOW

A restaurant management web application with online table reservations, dish ordering, and administration capabilities.

---

## Table of Contents

- [Technology Stack](#tec)
- [Requirements](#requirements)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Available npm Scripts](#available-npm-scripts)
- [Quick Workflow for New Developers](#quick-workflow-for-new-developers)
- [Notes](#notes)
- [Support](#support)

---

## Technology Stack

### Backend
- **Node.js** - server-side runtime environment
- **Express.js** - web framework
- **MongoDB** - database

### Frontend

- **Angular** - UI framework
- **Tailwind CSS** - utility-first CSS framework
- **Material Icons** - icon library

---

## Requirements

Before running the project, make sure you have the following installed on your machine:

- **Node.js** (latest stable version, recommended v18+)
- **npm** (latest stable version)
- **MongoDB** (latest stable version)

---

## Quick Start

### 1. Clone the repository

```bash
git clone <repo-url>
cd tableflow
```

### 2. Install dependencies
Install dependencies for both backend and frontend simultaneously:
```bash
npm install
```

### 3. Set up MailHog (intercept outgoing emails)
During development, it's recommended to use MailHog to intercept all outgoing emails to avoid sending real emails.

1. Go to the [MailHog Releases](https://github.com/mailhog/MailHog/releases) page.
2. Download the MailHog binary corresponding to your operating system and architecture.

**For Linux/macOS:**

```bash
# Place the downloaded file in the project root
# Rename it to 'MailHog'
# Make it executable
chmod +x MailHog
# Run MailHog
npm run mailhog_linux
```

**For Windows:**
```bash
# Place the downloaded MailHog.exe in the project root
npm run mailhog_windows
```

After that, you can view intercepted emails at: `http://localhost:8025`

### 4. Configure environment variables (`.env`)

1. Copy .env.example to .env in the backend folder:

```bash
# Linux/macOS
cp backend/.env.example backend/.env

# Windows
copy backend\.env.example backend\.env
```

2. Edit the backend/.env file and fill in the required values:

- MongoDB connection URL
- JWT secret keys
- SMTP settings for email
- Other configuration parameters

### 5. Database setup

Make sure MongoDB is running on your machine, then seed the database with initial data:
```bash
# Clear the database and insert seed data
npm run reset_db --prefix backend
```

Available database scripts:
```bash
# Insert seed data without clearing existing data
npm run seed_db --prefix backend

# Clear all collections in the database
npm run clear_db --prefix backend

# Clear the database and insert seed data
npm run reset_db --prefix backend
```

### 6. Start the project

Development mode (with live reload):
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

The project will be available at:

- **Frontend**: `http://localhost:4200` (default Angular port)
- **Backend API**: `http://localhost:3000` (or port specified in .env)
- **MailHog** (email viewer): `http://localhost:8025`

---

## Project Structure
```bash
tableflow/
├── backend/          # Server-side (Node.js + Express + MongoDB)
├── frontend/         # Client-side (Angular + Tailwind CSS)
├── MailHog           # MailHog executable (Linux/macOS)
├── MailHog.exe       # MailHog executable (Windows)
├── package.json      # Main npm configuration file
└── README.md         # Project documentation
```

---

## Available npm Scripts

### Root-level commands

```bash npm run dev``` — start the project in development mode \
```bash npm run build``` — build the project for production \
```bash npm start — start``` the production version \
```bash npm run mailhog_linux``` — start MailHog on Linux/macOS \
```bash npm run mailhog_windows``` — start MailHog on Windows \

### Backend commands

```bash
# Run from project root with --prefix backend
npm run seed_db --prefix backend
npm run clear_db --prefix backend
npm run reset_db --prefix backend
```

---

## Quick Workflow for New Developers

1. Clone the repository and navigate to the project folder
2. Run ```bash npm instal ``` to install all dependencies
3. Configure environment variables in ```bash backend/.env ```
4. Start MailHog (optional but recommended): ```bash npm run mailhog_linux ``` or ```bash npm run mailhog_windows ```
5. Reset and seed the database: ```bash npm run reset_db --prefix backend ```
6. Start the development server: ```bash npm run dev ```
7. Open your browser and navigate to the frontend and backend URLs

---

## Notes

- **MailHog** ensures that no real emails are sent during development. This is useful for testing registration, password resets, and notifications.
- All npm scripts are cross-platform compatible and work on Windows, Linux, and macOS.
- Seeding the database helps to quickly start working with the project with ready-made categories, dishes, and users.
- When making changes to the project structure, don't forget to update this README.

---

## Support

If you have any questions or issues with setting up the project, refer to the documentation of the respective technologies:

[Node.js Documentation](https://nodejs.org/docs/) \
[Angular Documentation](https://angular.io/docs) \
[MongoDB Documentation](https://docs.mongodb.com/) \
[Tailwind CSS Documentation](https://tailwindcss.com/docs)