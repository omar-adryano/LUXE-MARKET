# Luxe Market — Full-Stack Commerce Application

A full-stack commerce project built with a React/Vite storefront and an Express API. The repository includes MongoDB models and services for catalog, orders, shipping, and external commerce integrations.

## Technology

- React 18, TypeScript, Vite, and Tailwind CSS
- Express 4 and Node.js
- MongoDB with Mongoose
- JWT-based authentication middleware
- PayPal and Stripe client/server packages
- Socket.IO, scheduled jobs, and email integration

## Run locally

~~~bash
npm install
~~~

Create a local `.env` file using `.env.example` as a reference, then configure real credentials in your local environment. Do not commit secrets.

~~~bash
npm run dev
~~~

## Build

~~~bash
npm run build
npm start
~~~

## Security status

This repository is undergoing a security and maintainability review. Administrative audit and shipping-management endpoints have been restricted to authenticated administrators, and JWT authentication now requires an explicitly configured `JWT_SECRET`.

**Important:** The repository history previously contained a hard-coded JWT fallback value. Configure a new, strong, unique `JWT_SECRET` in every deployed environment and invalidate tokens signed with the old value. Updating the current source does not erase historical commits.

The latest dependency installation reported multiple npm audit vulnerabilities, including critical findings. The project must not be considered production-ready until dependency vulnerabilities and all API authorization paths have been reviewed and resolved.

## Project status

Development project under active review. Build and security checks should be treated as ongoing; this README does not claim production readiness or successful payment-provider configuration.
