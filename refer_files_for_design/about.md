# Seven Steps Web - Project Blueprint

## 1. Project Overview
**Seven Steps Web** is a modern, full-stack web application designed for a premium Salon, Spa, and Wellness center. It utilizes the latest web technologies to provide a seamless booking experience, showcase services (Salon, Laser, Nutrition), and manage administrative tasks.

## 2. Technology Stack

### Core Framework
- **Framework:** [Next.js v16.0.7](https://nextjs.org/) (App Router)
- **Language:** [TypeScript v5](https://www.typescriptlang.org/)
- **Authentication:** [Clerk](https://clerk.com/) (`@clerk/nextjs` ^6.35.5)

### Database & Backend
- **Database:** PostgreSQL (implied by Prisma provider)
- **ORM:** [Prisma](https://www.prisma.io/) v5.22.0
- **Server Actions:** Used for backend logic (e.g., `src/actions/search.ts`)

### UI & Design System
- **Styling Engine:** [Tailwind CSS v4](https://tailwindcss.com/) (using CSS variables & `@theme`)
- **Component Primitives:** [Radix UI](https://www.radix-ui.com/)
- **Component Library:** [shadcn/ui](https://ui.shadcn.com/) structure (`components/ui`)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (`framer-motion` ^12.23.25) & `tailwindcss-animate`
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Geist (implied by Next.js defaults) / Outfit (referenced in `globals.css`)

### Utilities
- **Date Handling:** `date-fns` & `react-day-picker`
- **Validation/Utility:** `clsx`, `tailwind-merge`

## 3. Architecture & Code Structure

The project follows the standard Next.js App Router directory structure:

```
seven-steps-web/
├── prisma/                  # Database management
│   ├── schema.prisma        # Database schema definition
│   └── seed-simple.ts       # Seeding scripts
├── public/                  # Static assets (images, icons)
├── src/
│   ├── actions/             # Server Actions (Backend Logic)
│   │   └── search.ts        # Service search functionality
│   ├── app/                 # App Router (Pages & Layouts)
│   │   ├── (auth)/          # Auth routes (sign-in, sign-up)
│   │   ├── admin/           # Admin dashboard
│   │   ├── about/           # About page
│   │   ├── book/            # Booking flow
│   │   ├── services/        # Service listing
│   │   │   ├── [category]/  # Dynamic category pages
│   │   │   └── ...
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Graphic Landing Page
│   ├── components/          # React Components
│   │   ├── ui/              # Reusable UI components (buttons, inputs)
│   │   ├── home/            # Homepage specific components (Hero, Testimonials)
│   │   └── ...
│   └── lib/                 # Shared utilities (db connection, utils)
└── catalogue.json           # Static Data Source for Services
```

## 4. Database Architecture (Prisma Schema)

The application uses a relational schema to manage users, services, offerings, and bookings.

### Core Models
- **User:** Stores customer and admin profiles (managed with Clerk ID sync usually).
    - Fields: `id`, `email`, `phone`, `role` (user/admin).
- **ServiceCategory & ServiceSubcategory:** Hierarchical organization of services.
- **Service:** The core product entity.
    - Fields: `name`, `price` (Float), `duration`, `active`, `isPopular`.
    - Relations: Belongs to `ServiceSubcategory`.
- **Booking & Appointment:** Manages scheduled sessions.
    - `Booking`: Represents a transaction/order.
    - `Appointment`: Represents the specific time slot for a service within a booking.
- **Specialized Models:**
    - `BridalPackage`: Distinct model for complex packages.
    - `Course`: Education/Academy course listings.

## 5. Logic & Data Flow

### Service Data Strategy
The application utilizes a dual-source strategy for service data:
1.  **Static Source (`catalogue.json`):** Acts as the "Master Menu" or initial seeder. It contains nested JSON data used to populate the UI or seed the database.
    - **Structure:** `categories` -> `name` (e.g., "Facials") -> `items` (list of services with `price`).
2.  **Dynamic Source (Database):** The live application queries the PostgreSQL database via Prisma for real-time availability, search, and booking management.
    - **Search:** `searchServices` action queries `db.service.findMany` with insensitive string matching on name, description, or category.

### Navigation Flow
1.  **Landing Page (`/`):**
    - **Hero Slider:** Visual engagement.
    - **Three Pillars:** Core value props.
    - **Service Highlights:** Sections for Salon, Laser, and Nutrition linked to `/services`.
    - **Call to Action:** "Explore" buttons leading to detailed listings.
2.  **Booking Flow (`/book`):** likely involves selecting services -> choosing date/time -> auth check -> payment/confirmation.
3.  **Admin Dashboard (`/admin`):** Protected route for managing bookings and services.

## 6. Design System

### Color Palette (OKLCH)
The design uses a sophisticated, high-end color palette defined in `globals.css`:
- **Primary:** Magenta/Berry (`#8b2457`) - Used for active states, buttons, accents.
- **Secondary:** Pink (`#FF8FB7`) - Used for highlights and soft backgrounds.
- **Background:** Light Pink / Off-white (`#fcf1f7`) - Soft, clear background.
- **Foreground:** Darker Wine (`#17060e`) - High contrast text.

### Typography
- **Font Family:** `Outfit` (sans-serif) - Modern, clean, and geometric.

### UI Components
- **Shadcn/UI:** Uses a copy-paste component architecture for maximum customization.
- **Cards, Accordions, Buttons:** Styled consistently with `rounded-3xl` or `rounded-full` for a soft, friendly aesthetic.

## 7. Development & Deployment

### Build Scripts
- `dev`: `next dev -p 7000` (Runs on port 7000)
- `build`: `next build`
- `postinstall`: `prisma generate` (Ensures Prisma client is in sync)

### Deployment
- **Platform:** Vercel (Optimized for Next.js)
- **Env Vars Required:**
    - `DATABASE_URL` (Postgres connection string)
    - `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (Auth)

---
*Generated by Antigravity*
