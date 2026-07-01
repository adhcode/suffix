# Suffix

**Custom email addresses on beautiful, meaningful domains — without the complexity.**

Suffix is an email platform that lets individuals and businesses use custom email addresses on curated lifestyle and corporate domains, with a strong focus on Africa and Nigeria.

**Example:**  
`name@omonaija.co`

Suffix handles the infrastructure, domains, and delivery — users just get a clean, professional email experience.

---

## Why Suffix?

Getting a custom email address today usually means:

- Buying a domain
- Managing DNS
- Paying for hosting
- Dealing with confusing email setups

**Suffix removes all of that.**

You choose a domain. We handle the rest.

---

## What Suffix Provides

- Custom email addresses on curated domains
- Reliable email delivery and inbox access
- Simple API-first backend
- Clean, modern frontend (Shadcn UI + Next.js)
- Built for scale from day one

Suffix uses established email infrastructure under the hood, while focusing on user experience, reliability, and simplicity.

---

## Project Status

🚧 **Early-stage / Active development**

This repository contains both the backend foundation and frontend UI of Suffix. Core architecture and inbox functionality are implemented, with more features coming soon.

---

## Tech Stack

### Backend
- **Node.js + TypeScript**
- **Express**
- **Clean Architecture** (Ports & Adapters)
- **IMAP-based email provider integration**
- **API-first design**
- **Zod** for validation

### Frontend
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Shadcn UI** components
- **Jotai** for state management
- **Responsive design** (mobile-first)

The system is designed so email providers, databases, and services can be swapped without touching core business logic.

---

## Current Capabilities

### Backend
- ✅ Fetch inbox emails via provider abstraction
- ✅ Pluggable email providers (dummy + real IMAP adapter)
- ✅ Clear separation between business logic and infrastructure
- ✅ Structured HTTP layer (routes → controllers → use cases)
- ✅ Clean Architecture with Hexagonal pattern

### Frontend
- ✅ Clean, minimalist inbox UI
- ✅ Email list with grouping (Regular emails + Newsletters)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Google-like email navigation (separate detail pages)
- ✅ Search bar and compose button
- ✅ Icon-based sidebar navigation
- ✅ Color-coded labels and badges

---

## Project Structure

```
suffix/
├── backend/
│   ├── src/
│   │   ├── application/         # Business logic
│   │   │   ├── ports/          # Interfaces (EmailProvider, Repository)
│   │   │   └── usecases/       # Use cases (FetchInbox, etc.)
│   │   ├── controllers/        # HTTP controllers
│   │   ├── infrastructure/     # External adapters
│   │   │   ├── db/            # Database implementations
│   │   │   └── emails/        # Email provider implementations
│   │   ├── middleware/         # Express middleware
│   │   ├── routes/            # API routes
│   │   ├── schemas/           # Validation schemas
│   │   └── index.ts           # Application entry point
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── app/
    │   ├── components/
    │   │   └── mail/          # Mail UI components
    │   ├── mail/
    │   │   └── [id]/         # Email detail page (dynamic route)
    │   ├── layout.tsx
    │   ├── page.tsx          # Main inbox page
    │   └── globals.css
    ├── components/
    │   └── ui/               # Shadcn UI components
    ├── lib/
    │   └── utils.ts
    ├── package.json
    └── next.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- TypeScript knowledge

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend API will run on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3001`

---

## API Endpoints

### Get Inbox
```http
GET /api/inbox/:userId
```

Returns list of emails for a specific user.

---

## What's Coming Next

- [ ] Sending emails
- [ ] Mailbox provisioning
- [ ] Authentication & authorization
- [ ] Persistent database (PostgreSQL/MongoDB)
- [ ] Billing & subscription plans
- [ ] Email attachments
- [ ] AI-powered features:
  - Email summaries
  - Smart replies
  - Automatic categorization
  - Priority inbox
- [ ] Email composer UI
- [ ] Email search functionality
- [ ] Folder management (Drafts, Sent, Trash, etc.)
- [ ] Contact management
- [ ] Mobile apps (iOS/Android)

---

## Architecture Highlights

### Clean Architecture

The backend follows Clean Architecture principles with clear separation of concerns:

- **Domain Layer**: Core business logic (use cases)
- **Application Layer**: Application-specific business rules
- **Infrastructure Layer**: External concerns (databases, email providers, APIs)
- **Presentation Layer**: HTTP routes and controllers

### Dependency Inversion

All dependencies point inward. Infrastructure depends on domain, never the other way around. This makes the system:

- **Testable**: Easy to mock dependencies
- **Flexible**: Swap implementations without changing business logic
- **Maintainable**: Clear boundaries between layers

---

## Vision

Suffix aims to become the **easiest way to own a meaningful, professional email identity** — especially for creators, professionals, and businesses across Africa.

We believe email addresses should be:
- **Meaningful**: Reflect your identity, not just a generic domain
- **Simple**: No technical knowledge required
- **Reliable**: Just works, every time
- **Beautiful**: Clean, modern interface

---

## Contributing

Contributions are welcome! This is an early-stage project with lots of opportunities to make an impact.

### Areas where you can help:
- Backend features (auth, database, sending emails)
- Frontend improvements (UI/UX, accessibility, performance)
- Documentation
- Testing
- Bug fixes

---

## License

MIT

---

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ for Africa**
