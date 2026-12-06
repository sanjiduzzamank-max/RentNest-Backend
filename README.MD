# RentNest Backend API

RentNest is a Rental Property Management REST API built with **Node.js, Express.js, TypeScript, Prisma ORM, PostgreSQL, and Stripe**. It allows landlords to list rental properties, tenants to request rentals and make online payments, and admins to manage the entire platform.

---

## 🌐 Live API

Live API Link: [RentNest Live API](https://restnestbackend-nine.vercel.app/)

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Role-Based Authorization
- Profile Management

### 👥 User Roles
- Admin
- Landlord
- Tenant

### 🏠 Property Management
- Create Property
- Update Property
- Delete Property
- Get Single Property
- Get All Properties
- Search, Filter, Sort & Pagination

### 📂 Category Management
- Create Category
- Update Category
- Delete Category
- Get Categories

### 📝 Rental Request
- Create Rental Request
- Approve / Reject Rental Request
- Get Rental Requests
- Get Single Rental Request

### 💳 Payment (Stripe)
- Stripe Checkout Session
- Stripe Webhook
- Payment History
- Get Single Payment

### ⭐ Review
- Create Review
- Update Review
- Delete Review
- Get Reviews

### 🛡️ Admin
- Get All Users
- Ban / Unban User
- Get All Properties
- Get All Rental Requests

---

## 🛠️ Tech Stack

- **Runtime & Framework:** Node.js, Express.js, TypeScript
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Authentication & Security:** JWT, Bcrypt, Cookie Parser, CORS
- **Validation:** Zod
- **Payment Gateway:** Stripe

---

## 📁 Project Structure

```text
Rest_Nest/
├── prisma/
│   ├── migrations/
│   └── schema/
│       ├── category.prisma
│       ├── enums.prisma
│       ├── payment.prisma
│       ├── profile.prisma
│       ├── property.prisma
│       ├── rentalRequest.prisma
│       ├── review.prisma
│       ├── schema.prisma
│       └── user.prisma
├── src/
│   ├── config/
│   │   └── index.ts
│   ├── lib/
│   │   ├── prisma.ts
│   │   └── stripe.ts
│   ├── middlewares/
│   │   ├── auth.ts
│   │   ├── globalErrorHandler.ts
│   │   ├── notFound.ts
│   │   └── validateRequest.ts
│   ├── modules/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── category/
│   │   ├── payment/
│   │   ├── property/
│   │   ├── Rental_Request/
│   │   ├── review/
│   │   └── user/
│   ├── utils/
│   │   ├── catchAsync.ts
│   │   ├── jwt.ts
│   │   └── sendResponse.ts
│   ├── app.ts
│   └── server.ts
├── .env.sample
├── package.json
├── prisma.config.ts
├── RestNest_Backend.postman_collection.json
├── tsconfig.json
├── tsup.config.ts
└── vercel.json
⚙️ Environment VariablesCreate a .env file in the root directory (refer to .env.sample):Code snippetPORT=5000

DATABASE_URL=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

JWT_ACCESS_EXPIRES_IN=
JWT_REFRESH_EXPIRES_IN=

BCRYPT_SALT_ROUNDS=

APP_URL=

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRODUCT_PRICE_ID=
🚀 Installation & SetupClone the repositoryBashgit clone [https://github.com/sanjiduzzamank-max/RentNest-Backend.git](https://github.com/sanjiduzzamank-max/RentNest-Backend.git)
Navigate to the project directoryBashcd RentNest-Backend
Install dependenciesBashnpm install
Generate Prisma ClientBashnpx prisma generate
Run Database MigrationsBashnpx prisma migrate dev
Start Development ServerBashnpm run dev
🏗️ Build & ProductionBuild the project:Bashnpm run build
Start production server:Bashnpm start
📦 API ModulesModuleDescriptionAuthenticationLogin, Registration & Token ManagementUserUser Profile ManagementCategoryProperty CategoriesPropertyProperty CRUD, Search & FilteringRental RequestTenant Rental WorkflowPaymentStripe Payment IntegrationReviewProperty Ratings & ReviewsAdminPlatform & User Management APIs🔑 Authentication HeaderProtected routes require a Bearer token in the request header:PlaintextAuthorization: Bearer <Access_Token>
💳 Stripe IntegrationCheckout Session CreationSubscription / Payment ModeWebhook Event HandlingPayment History & Status Tracking📄 LicenseThis project is developed for educational purposes.👨‍💻 AuthorSanjid KhanRepository: RentNest-BackendGitHub Profile: sanjiduzzamank-max