<div align="center">

<!-- Animated Neon Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:090d16,50:6a00f4,100:00f5d4&height=200&section=header&text=QUICK-BITES&fontSize=55&fontColor=00f5d4&fontAlignY=38&desc=Full-Stack%20PERN%20Prototype%20%E2%80%A2%20Auth%2C%20Vault%20%26%20Booking%20Workspace&descAlignY=58&descColor=ff007f" width="100%" />

<!-- Neon Typing Tagline -->
<a href="https://github.com/Koerwen-Zullo/Quick-Bites">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=00F5D4&center=true&vCenter=true&width=680&lines=Full-Stack+TypeScript+(React+%2B+Express+%2B+Prisma);JWT+Access+%26+HTTP-Only+Refresh+Token+Rotation;Modular+Dashboard%3A+Password+Vault+%26+Room+Booking;Work-in-Progress+Architecture+Prototype" alt="Typing SVG" />
</a>

<br/>

<!-- Neon Shields.io Badges -->
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-94.3%25-090d16?style=for-the-badge&logo=typescript&logoColor=00f5d4&labelColor=141b2d&color=00f5d4)
![React](https://img.shields.io/badge/CLIENT-REACT%20%2B%20VITE-090d16?style=for-the-badge&logo=react&logoColor=00bbf9&labelColor=141b2d&color=00bbf9)
![Express](https://img.shields.io/badge/SERVER-EXPRESS.JS-090d16?style=for-the-badge&logo=express&logoColor=ff007f&labelColor=141b2d&color=ff007f)
![Prisma](https://img.shields.io/badge/ORM-PRISMA-090d16?style=for-the-badge&logo=prisma&logoColor=9b5de5&labelColor=141b2d&color=9b5de5)

</div>

---

## `⚡` Project Glimpse

**Quick-Bites** is a full-stack **TypeScript (PERN)** monorepo prototype exploring production-grade authentication patterns and multi-module dashboard workflows. Rather than a finished consumer release, this repository captures the core client-server architecture: a decoupled **React + Vite** frontend paired with a layered **Express + Prisma + PostgreSQL** backend.

> [!NOTE]
> **Repository Status:** Active architecture prototype — core authentication, token-refresh interceptors, database migrations, and client-side dashboard scaffolds are implemented.

---

## `✦` What Was Built (Core Architecture)

| Layer | Implemented Highlights |
| :--- | :--- |
| **`🔐` Token & Cookie Auth** | Dual-token flow on the Express backend (`auth.controller.ts`, `authCookies.ts`, `refreshToken.ts`) paired with an auto-retrying client wrapper (`authFetch.ts`) and route guards (`ProtectedRoute`, `PublicRoute`). |
| **`🗄️` Prisma Data Layer** | Relational schema (`schema.prisma`) with five incremental migrations tracking users, user profile fields, rooms, and refresh token persistence. |
| **`🔑` Password Manager UI** | Dedicated dashboard view (`PasswordManagerPage.tsx`), modal creation flow (`PasswordModal.tsx`), React Context (`passwordContext.tsx`), and custom state hook (`usePassword.ts`). |
| **`🏨` Room Booking Scaffold** | Dashboard booking module (`BookRoomPage.tsx`) backed by Prisma `rooms` schema migrations and sidebar navigation (`SideBarPage.tsx`). |
| **`🛡️` Validation & Middleware** | Request payload validation (`auth.validation.ts`), JWT verification middleware (`auth.middleware.ts`), and centralized error handling (`error.middleware.ts`). |

---

## `🧬` System Flow

```mermaid
flowchart LR
    subgraph Client [React + Vite Client]
        AuthPages[Login / Register]
        Guards[Protected / Public Routes]
        Fetch[authFetch Interceptor]
        Dash[Dashboard Modules<br/>Password Vault & Book Room]
    end

    subgraph Server [Express + TypeScript API]
        Routes[auth.routes.ts]
        Mid[Validation & Auth Middleware]
        Ctrl[auth.controller.ts]
        Svc[auth.services.ts]
    end

    DB[(PostgreSQL<br/>via Prisma ORM)]

    AuthPages --> Fetch
    Guards --> Dash
    Dash --> Fetch
    Fetch <-->|JWT + HTTP-Only Cookie| Routes
    Routes --> Mid --> Ctrl --> Svc <--> DB
