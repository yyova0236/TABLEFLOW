# TABLEFLOW

## Requirements

Before running the project, make sure you have the following installed on your machine:

- **Node.js** (latest stable version)
- **npm** (latest stable version)
- **MongoDB** (latest stable version)

---

## Development Setup

### 1. Intercept outgoing emails (MailHog)

During development, it's recommended to intercept all outgoing emails to avoid sending real emails. MailHog allows you to view emails in a web interface instead of actually sending them.

**Steps to set up MailHog:**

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

- Place the downloaded `MailHog.exe` in the project root.
- Run the following script:

```bash
npm run mailhog_windows
```

After that, you can view intercepted emails at: [http://localhost:8025](http://localhost:8025)

---

### 2. Configure environment variables

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env   # Linux/macOS
copy .env.example .env # Windows
```

2. Fill in your local configuration values (MongoDB URL, JWT secrets, email credentials, etc.) in `.env`.

---

### 3. Database Setup

1. Make sure MongoDB is running on your machine.
2. Seed the database with initial data:

```bash
# Clear existing data and insert seed data
npm run reset_db
```

**Available scripts:**

- `npm run seed_db` – inserts seed data without clearing existing data
- `npm run clear_db` – clears all collections in the database
- `npm run reset_db` – clears the database and inserts seed data

---

### 4. Start the project

**Development mode (with live reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm run start
```

This will start both the backend server and the frontend client.

---

### 5. Quick workflow for a new developer

1. Clone the repository:

```bash
git clone <repo-url>
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables (`.env`)
4. Start MailHog (optional, but recommended for email testing):

```bash
npm run mailhog
```

5. Reset and seed the database:

```bash
npm run reset_db
```

6. Start the development server:

```bash
npm run dev
```

7. Open your browser:

- Backend API: `http://localhost:<api-port>`
- Frontend: `http://localhost:<client-port>`
- MailHog (emails): `http://localhost:8025`

---

### Notes

- **MailHog** ensures that no real emails are sent during development. This is useful for testing registration, password resets, and notifications.
- All npm scripts are cross-platform compatible with minor adjustments as noted.
- Seeding the database helps to have a ready-to-use project with predefined categories, dishes, and users.
