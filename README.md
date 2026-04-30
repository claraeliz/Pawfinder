# PawFinder

A pet adoption platform built with React. Browse available animals, submit adoption requests, and manage the shelter — all in one place.

## Features

- **Visitor** — browse all pets and read about the platform
- **Subscriber** — register, browse pets, and submit adoption requests
- **Admin** — add/edit pets, view adoption history, manage users and blacklist, see dashboard statistics

## Tech Stack

- React + Vite
- React Router v6
- Context API (auth, adoptions, pets)
- Tailwind CSS v4
- Recharts
- Dog CEO API (pet images)
- localStorage for persistence

## Getting Started

```bash
npm install
npm run dev
```

## Test Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@pawfinder.com | 123456 | Admin |
| any other email | your choice | Subscriber |

## Pages

| Page | Public | Subscriber | Admin |
|------|--------|------------|-------|
| About | ✓ | ✓ | ✓ |
| All Pets | ✓ | ✓ | ✓ |
| Register / Login | ✓ | | |
| Adopt a Pet | | ✓ | |
| Profile | | ✓ | ✓ |
| Dashboard | | | ✓ |
| Add a Pet | | | ✓ |
| Adoption History | | | ✓ |
| Users | | | ✓ |
| Blacklist | | | ✓ |
