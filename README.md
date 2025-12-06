# Aşçısından - Home Cook Meal Ordering Platform

A comprehensive meal ordering platform that connects customers with home cooks and couriers.

## Overview

Aşçısından ("From the Cook") is a three-part platform:

1. **Customer App** (`apps/customer`) - Customer-facing web app with Turkish/English support
2. **Merchant Panel** (`apps/merchant`) - Admin panel for cooks and couriers (Turkish)
3. **Admin Dashboard** (`apps/admin`) - General administration dashboard

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: NextAuth.js
- **Internationalization**: next-intl (Turkish/English)
- **Monorepo**: pnpm workspaces

## Project Structure

```
ascisindan/
├── apps/
│   ├── customer/        # Customer-facing app (port 3000)
│   ├── merchant/        # Merchant admin panel (port 3001)
│   └── admin/           # General admin dashboard (port 3002)
├── packages/
│   ├── database/        # Prisma schema and client
│   ├── ui/              # Shared UI components
│   ├── types/           # Shared TypeScript types
│   └── utils/           # Shared utilities
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+
- PostgreSQL

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

4. Set up the database:
   ```bash
   pnpm db:generate
   pnpm db:push
   ```

5. Start development servers:
   ```bash
   # All apps
   pnpm dev

   # Individual apps
   pnpm dev:customer   # http://localhost:3000
   pnpm dev:merchant   # http://localhost:3001
   pnpm dev:admin      # http://localhost:3002
   ```

## Features

### Customer App
- Login/Register with email/password
- Browse nearby cooks with ratings and specialties
- View cook profiles, menus, kitchen videos
- Order for immediate or scheduled delivery
- Multiple delivery options (pickup, cook delivery, courier)
- Turkish/English language support
- Payment via credit card or cash

### Merchant Panel (Turkish)
- Role-based registration (Aşçı, Kurye, or both)
- Document upload (license, certificates)
- Tax information (Vergi Levhası)
- Menu management with pricing
- Video uploads for biography, kitchen, and menu items
- Order management with approval/rejection
- Delivery zone selection for couriers
- Courier bidding system

### Admin Dashboard
- Approve/block merchants and customers
- Monitor orders and revenue
- View platform metrics
- User management

## Database Schema

The database includes models for:
- Users, Customers, Merchants
- Cooks and Couriers
- Menus and Menu Items
- Orders and Order Items
- Payments and Ratings
- Delivery tracking
- Notifications

## License

Private - All rights reserved.
