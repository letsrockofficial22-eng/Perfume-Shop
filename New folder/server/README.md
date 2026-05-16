# LuxeScent Backend (Simple Node.js / Express)

This is a minimal backend for the LuxeScent frontend.

## Features
- Register / Login (JWT)
- Product CRUD for admin (price + stock control)
- Orders (create + list) so you can see who bought what
- File-based JSON storage: `server/db.json`

## Run
```bash
npm install
node server/server.mjs
```

By default it runs on **http://localhost:8787**.

## Environment variables
- `PORT` (default 8787)
- `JWT_SECRET` (important for production)
- `ADMIN_EMAIL` (default: admin@luxescent.local)

If you register a user with `ADMIN_EMAIL`, that account becomes admin.

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/me`
- `GET /api/products`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/orders` (auth)
- `GET /api/orders/my` (auth)
- `GET /api/admin/orders` (admin)
