# Interactive IPv4 & IPv6 Networking Academy

**A gamified, bilingual (Bangla & English), interactive web platform designed to teach IPv4, IPv6, Subnetting, Internet Routing, DNS, ISP Architecture, and KVM VPS Networking — from zero technical background to production networking.**

[![Next.js](https://img.shields.io/badge/Next.js-15.1.6-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma_5-336791?logo=postgresql)](https://www.prisma.io/)
[![Redis](https://img.shields.io/badge/Redis-ioredis-DC382D?logo=redis)](https://redis.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

---

## Screenshots

### Home & Bilingual White-Mode UI (`Hind Siliguri` Typography)
![Home Page](docs/screenshots/01-home.png)

### Structured Quest Map (Level 00 Zero Basics → Advanced Levels)
![Quest Map](docs/screenshots/02-quest-map.png)

### Zero-Prerequisite Interactive Lesson (Switch & Address Game with Optional Skip)
![Zero Basics Lesson](docs/screenshots/03-lesson-zero-basics.png)

### Interactive Networking Labs & Simulators
![Interactive Labs](docs/screenshots/04-interactive-labs.png)

### Live DNS, RDAP/WHOIS & Public IP Lookup Tools
![Live Tools](docs/screenshots/05-live-tools.png)

### Gamified Quiz & Assessment Center
![Quiz Challenges](docs/screenshots/06-quiz-challenges.png)

---

## Key Features

- **Bilingual Education (`বাংলা` Default / `English` Toggle):** Written in natural, beginner-friendly Bengali with accurate English networking terms (`IPv4`, `IPv6`, `CIDR`, `Subnet Mask`, `SLAAC`, `BGP`, `RDAP`, `KVM`) and styled with `Hind Siliguri`.
- **Level 00 — Zero Prerequisites (Optional Skip):** Teaches absolute beginners what a bit (`0`/`1`) and an address mean using an interactive light-switch puzzle before touching octets or binary math. Learners who already know the basics can skip straight to Level 01.
- **12 Interactive Hands-On Simulators & Games (`src/components/games/`):**
  - `ZeroBasicsGame` — Light-switch (`0`/`1`), 4-bit nibble, and house-address analogy puzzle
  - `PacketJourneyGame` — Visual packet delivery across Client, Switch, Router, ISP, and Server
  - `BitFlipperGame` — Real-time 8-bit binary switch board & decimal conversion game
  - `IPv4Inspector` — Live IPv4 structure, binary representation, Class, Public/Private/RFC-5737 identifier
  - `SubnetSlicerGame` — Interactive CIDR prefix slider, network/broadcast/usable host range breakdown
  - `NatPatGame` — Visual Private-to-Public NAT/PAT translation simulator
  - `IPv6CompressGame` — Step-by-step IPv6 `::` zero-compression and expansion trainer
  - `IPv6PrefixSimulator` — Interactive `/1` to `/128` IPv6 prefix calculator (`/64` LAN/SLAAC, `/118` routed pool, `/127` P2P, `/128` host route)
  - `NetworkTopologyBuilder` — Interactive node graph built with `@xyflow/react`
  - `DNSSimulator` — DNS resolution flow (`A`, `AAAA`, `MX`, `PTR`)
  - `KVMVPSSimulator` — Host hypervisor routing, `/128` vs `/64` allocation, and VPS gateway lab
  - `SimulatedTerminal` — Safe sandbox CLI practice (`ping`, `traceroute`, `ip route`, `dig`)
- **Live Internet Lookup Tools (`/tools`):** Real-time DNS lookup, RDAP/IP WHOIS inspection, Reverse DNS (`PTR`), and client Public IP detection via `/api/tools/lookup`.
- **Gamified LMS & Progress System:** XP, Levels, Learning Streaks, Badges/Achievements, Quiz Assessments (`/challenges`), Leaderboard (`/leaderboard`), and Student Dashboard (`/dashboard`).
- **Admin Dashboard & CMS (`/admin`):** Bilingual lesson creation and management with search, level/role/status filtering, and pagination.
- **Authentication & Email Flows:** Credentials login (`NextAuth v5` + `bcryptjs`), optional Google OAuth, email verification, and password reset via SMTP (`nodemailer`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `15.1.6` (App Router, Standalone Output) |
| UI & Styling | React `19`, Tailwind CSS `3.4`, Framer Motion, Lucide Icons, `Hind Siliguri` |
| Visualizations | `@xyflow/react` (Topology Builder), `recharts` (Analytics) |
| Database & ORM | PostgreSQL + Prisma `5.22.0` (`23` models in `prisma/schema.prisma`) |
| Cache & Rate Limit | Redis via `ioredis` |
| Auth & Validation | `next-auth` (`5.0.0-beta.25`), `bcryptjs`, `zod` |
| Email | `nodemailer` (SMTP) |
| Deployment | Docker (`node:22-alpine` multi-stage build) + Docker Compose |

---

## Project Structure

```text
ip-academy/
├── docs/
│   ├── DEPLOYMENT.md          # Production Docker, PostgreSQL, Redis & Nginx guide
│   ├── TESTING.md             # Build, API, UI & simulator verification guide
│   └── screenshots/           # UI screenshots (01-home.png .. 06-quiz-challenges.png)
├── prisma/
│   ├── schema.prisma          # 23-model PostgreSQL schema (LMS, quizzes, labs, XP, auth)
│   └── seed.ts                # Bilingual seed data (modules, lessons, quizzes, achievements)
├── src/
│   ├── app/                   # Next.js App Router pages & REST API endpoints
│   │   ├── admin/             # Admin CMS dashboard
│   │   ├── challenges/        # Quiz & assessment center
│   │   ├── dashboard/         # Student progress dashboard
│   │   ├── labs/              # Interactive simulator playground
│   │   ├── leaderboard/       # XP leaderboard
│   │   ├── quest/             # Quest map & slug-based interactive lessons
│   │   ├── tools/             # Live DNS / RDAP / PTR / Public IP lookup
│   │   └── api/               # health, auth, progress, quiz, tools, admin endpoints
│   ├── components/
│   │   ├── games/             # 12 interactive networking simulators & puzzles
│   │   └── ...                # Navbar, LanguageProvider, QuestMapClient, AdminCmsClient
│   └── lib/
│       ├── auth.ts            # NextAuth v5 configuration
│       ├── gamification.ts    # XP, leveling & badge helpers
│       ├── i18n.ts            # Bangla / English dictionary & translations
│       ├── mailer.ts          # Nodemailer SMTP helper
│       ├── networking.ts      # Pure IPv4/IPv6 CIDR & binary calculation helpers
│       ├── prisma.ts          # Prisma client singleton
│       └── redis.ts           # Redis client singleton
├── .env.example               # Template environment variables (no secrets)
├── .gitignore
├── docker-compose.yml         # Container definition wired to existing PG/Redis networks
├── Dockerfile                 # Multi-stage standalone Next.js build
└── package.json
```

---

## Quick Start (Local Development)

### 1. Prerequisites
- Node.js `20+` (or `22+`)
- PostgreSQL `15+`
- Redis `7+`

### 2. Clone & Install Dependencies

```bash
git clone https://github.com/dev-talha/ip-networking-academy.git
cd ip-networking-academy
npm install --legacy-peer-deps
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your own local or server credentials:

```bash
cp .env.example .env
```

Generate a strong `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 4. Push Schema & Seed Database

```bash
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
```

> **Security Note:** Review `prisma/seed.ts` before seeding a public instance and immediately rotate any default seeded admin/student credentials after first login.

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`.

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `REDIS_URL` | Yes | Redis connection string |
| `NEXTAUTH_URL` | Yes | Public base URL (e.g. `https://ip.abutalha.com.bd`) |
| `AUTH_SECRET` | Yes | Random secret used by NextAuth v5 |
| `AUTH_TRUST_HOST` | Yes | Set to `true` behind Nginx/reverse proxy |
| `SMTP_HOST` | For Email | SMTP server hostname |
| `SMTP_PORT` | For Email | SMTP port (typically `587` or `465`) |
| `SMTP_USER` | For Email | SMTP username |
| `SMTP_PASS` | For Email | SMTP password |
| `SMTP_FROM` | For Email | Sender display name and email |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth Client Secret |

---

## Documentation

- [Deployment Guide (Docker, Existing PostgreSQL/Redis & Nginx)](docs/DEPLOYMENT.md)
- [Testing & Verification Guide](docs/TESTING.md)
