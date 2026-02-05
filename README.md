# NestJS Admin Panel - Dot Intern Challenge

A generic Admin Panel built with NestJS, TypeORM, and EJS, following the MVC architecture.

## Tech Stack
-   **Framework**: [NestJS](https://nestjs.com/) (Node.js)
-   **Language**: TypeScript
-   **Database**: Microsoft SQL Server (MSSQL)
-   **ORM**: TypeORM
-   **View Engine**: EJS (Server-Side Rendering)
-   **Auth**: Express Session
-   **CSS**: Bootstrap 5 (via CDN for simplicity)

## Database Design
-   **Category**: `id`, `name`
-   **Product**: `id`, `name`, `price`, `categoryId` (Foreign Key)
*Relationship: One Category has Many Products.*

## Project Structure
```
src/
 ├─ modules/
 │   ├─ auth/       # Login Controller & Service
 │   ├─ category/   # Category CRUD
 │   ├─ product/    # Product CRUD & Relationships
 │   ├─ dashboard/  # Dashboard View
 ├─ common/
 │   ├─ filters/    # Global Error Handling
 │   ├─ guards/     # Session Authentication Guard
 ├─ views/          # EJS Templates
 │   ├─ auth/
 │   ├─ category/
 │   ├─ product/
 │   ├─ layout/     # Shared Partials
```

## Setup & Running

### 1. Prerequisites
- Node.js (v18+)
- SQL Server (Local or Docker)

### 2. Database Configuration
Ensure your local SQL Server is running.
Update `.env` with your credentials:
```env
DB_TYPE=mssql
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=your_password
DB_NAME=dot_intern
```

### 3. Installation
Install dependencies:
```bash
npm install
```

### 4. Start App
```bash
# Development mode
npm run start:dev
```

Open `http://localhost:3000` in your browser.
**Default Credentials**:
- Username: `admin`
- Password: `admin` (Check .env if different)

## Features
1.  **Authentication**: Protected routes with Session Guard.
2.  **MVC Pattern**: Separated logic (Service) from presentation (View/Controller).
3.  **CRUD**: Full management for Categories and Products.
4.  **Search**: Filter lists by name.
5.  **Error Handling**: User-friendly error pages for 404/500 using Global Exception Filter.

## Technical Notes
-   **Validation**: Uses `ValidationPipe` with `class-validator` DTOs.
-   **Error Handling**: `AllExceptionsFilter` catches exceptions and renders `views/error.ejs` instead of returning JSON (unless it's an API route, though this project focuses on View rendering).
