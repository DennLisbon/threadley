# 🧵 Threadley

🚀 **A place to start conversations and keep them going.**

Threadley is a tag-based discussion app where you can publish posts, reply in nested threads and vote on what matters. I built it to practice full-stack development with Next.js and TypeScript, from authentication to database modeling. 💡

## ✨ Features

- Sign up and sign in with Neon Auth
- Create posts with up to 5 tags
- Feed sorted by **Hot**, **New** or **Top**
- Filter posts by tag, with a sidebar of top tags
- Nested comments and replies, with an "OP" badge for the post author
- Upvotes and downvotes on posts and comments
- Seed script with demo posts, comments and votes

> The "Trending Today" panel currently shows static sample data.

## 🛠️ Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions, Cache Components)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Neon](https://neon.tech) (Postgres and Auth)
- [Prisma 7](https://www.prisma.io)
- [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) and [Lucide](https://lucide.dev) icons

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+, 22.12+ or 24+
- A [Neon](https://neon.tech) project with Neon Auth enabled

### Installation

```bash
git clone https://github.com/DennLisbon/threadley.git
cd threadley
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL="your-neon-connection-string"
NEON_AUTH_BASE_URL="your-neon-auth-url"
NEON_AUTH_COOKIE_SECRET="a-random-string-with-at-least-32-characters"
```

Set up the database and start the development server:

```bash
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo data (optional)

```bash
npx tsx scripts/seed.ts
```

If the database already has posts, the script skips them. Setting `SEED_FORCE=1` **deletes all posts, comments and votes** before seeding again.

## 📁 Project Structure

```
app/          Routes and layouts
components/   Feed, post, layout and UI components
lib/          Server actions, database queries and auth
prisma/       Database schema
providers/    Neon Auth UI provider
scripts/      Database seed scripts
```

## 🙏 Credits

Built while following [this YouTube tutorial](https://youtu.be/otXvVyIcixU).
