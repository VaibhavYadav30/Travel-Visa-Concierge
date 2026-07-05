# Travel & Visa Concierge

A multi-user web application for checking visa requirements, planning trips, and tracking travel documents — built with Next.js, Tailwind CSS, and NextAuth.

## Tech Stack

- **Frontend**: Next.js 16 (App Router) with Tailwind CSS v4
- **Backend**: Next.js API Routes
- **Database**: JSON files (in `/data/`) — no SQL/NoSQL database required
- **Authentication**: NextAuth.js (Credentials provider, JWT sessions)
- **Password Hashing**: bcryptjs
- **Icons**: lucide-react

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm

### Setup

```bash
# Install dependencies
npm install

# Seed the database with sample countries and visa rules
node scripts/seed.js

# Start the development server
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### First-Time Use

1. Open the app and you'll be redirected to the login page
2. Click "Sign up" to create a new account
3. After signing up you'll be automatically logged in
4. Start by adding your passport info in Settings
5. Use the Visa Checker to look up requirements
6. Plan trips and track your documents!

## Features

- **Multi-User Authentication**: Signup/login with email & password, JWT sessions
- **Visa Requirement Checker**: Check visa status between 30+ countries with 43 country-pair rules
- **Trip Planner**: Create trips with dates, purpose, and notes
- **Document Checklist**: Auto-generated checklists based on visa type, with custom items
- **Passport Tracker**: Store passport details, get expiry warnings
- **Dashboard**: Upcoming trips with countdown, pending documents, passport alerts

## Project Structure

```
travel/
├── app/                     # Next.js App Router pages & API routes
│   ├── api/                 # Backend API routes
│   │   ├── auth/            # NextAuth + signup
│   │   ├── countries/       # Country list
│   │   ├── trips/           # CRUD trips
│   │   ├── user/passport/   # Passport info
│   │   └── visa-check/      # Visa lookup
│   ├── components/          # Shared UI components
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   ├── settings/            # Passport settings
│   ├── trips/               # Trip list, detail, and new trip
│   ├── visa-checker/        # Visa checker page
│   └── page.js              # Dashboard
├── data/                    # JSON file database
├── lib/                     # Utilities (db helper)
├── scripts/                 # Seed script
└── middleware.js             # Route protection
```

## Data Storage

This app uses JSON files in the `/data` directory for all data storage:

- `users.json` — User accounts with hashed passwords and passport info
- `trips.json` — Trip records with checklists
- `countries.json` — Country reference data
- `visaRules.json` — Visa requirement rules

### ⚠️ Important Note

**JSON file storage is for demo/small-scale use only.** It works well for development and single-instance deployments, but has limitations:

- No concurrent multi-instance support
- No transactions or ACID guarantees
- Data grows linearly in memory
- File I/O bottleneck under heavy load

**For production / multi-instance deployments**, migrate to a real database like:
- **PostgreSQL** (recommended for relational data)
- **MongoDB** (if you prefer document storage)
- **SQLite** (lightweight single-file alternative)

## Visa Data

The visa rules included are **sample data only** and may not reflect current real-world requirements. For production use, integrate with a real visa-data API:

- [Sherpa](https://www.joinsherpa.com/) — Travel restriction API
- [VisaGuide](https://visaguide.world/) — Visa requirements database
- [Timatic](https://www.iata.org/en/publications/timatic/) — IATA's official travel information

## Environment Variables

Create a `.env.local` file for production:

```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

For development, a default secret is used (not recommended for production).

## License

MIT
