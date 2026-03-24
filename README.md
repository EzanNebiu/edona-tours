# Edona Travel - Full-Stack Travel Agency Application

A modern, production-grade travel agency web application built with React and PHP. Features a beautiful Albanian language interface, admin panel with full CRUD operations, and a REST API backend.

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing fast development
- **Tailwind CSS v4** for styling
- **Zustand** for state management
- **TanStack Query** (React Query v5) for data fetching
- **React Router v6** for routing
- **React Hook Form + Zod** for form validation
- **Lucide React** for icons

### Backend
- **PHP 8.2** with vanilla implementation
- **MySQL 8** for database
- **JWT** authentication with httpOnly cookies
- **PDO** for secure database operations

## 📁 Project Structure

```
edona-travel/
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── api/           # API client and calls
│   │   ├── store/         # Zustand state management
│   │   └── types/         # TypeScript type definitions
│   └── package.json
├── backend/           # PHP REST API
│   ├── public/            # Entry point and uploads
│   ├── src/
│   │   ├── Controllers/   # Request handlers
│   │   ├── Models/        # Data models
│   │   ├── Middleware/    # Auth and CORS
│   │   └── Core/          # Router, Database, Response
│   └── migrations/        # Database schema
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- PHP 8.2+
- MySQL 8+
- Composer

### Frontend Setup

```bash
cd frontend
npm install
cp ../.env.example .env
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

1. **Install PHP dependencies:**
```bash
cd backend
composer install
```

2. **Create database:**
```sql
CREATE DATABASE edona_travel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. **Run migrations:**
```bash
mysql -u root -p edona_travel < migrations/001_create_offers.sql
mysql -u root -p edona_travel < migrations/002_create_destinations.sql
mysql -u root -p edona_travel < migrations/003_create_users.sql
```

4. **Configure environment:**
Copy `.env.example` to `.env` and update database credentials.

5. **Create uploads directory:**
```bash
mkdir -p public/uploads
chmod 755 public/uploads
```

6. **Start PHP server:**
```bash
php -S localhost:8080 -t public
```

The API will be available at `http://localhost:8080/api`

## 🔐 Admin Access

**Default Admin Credentials:**
- Email: `admin@edonatravel.com`
- Password: `admin123`

Access the admin panel at: `http://localhost:5173/admin`

## 📡 API Endpoints

### Public Endpoints
- `GET /api/offers` - List all active offers
- `GET /api/offers/:id` - Get single offer
- `GET /api/destinations` - List all active destinations
- `GET /api/destinations/:id` - Get single destination
- `POST /api/newsletter` - Subscribe to newsletter

### Auth Endpoints
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/me` - Get current user

### Admin Endpoints (JWT Required)
- `POST /api/admin/offers` - Create offer
- `POST /api/admin/offers/:id` - Update offer
- `DELETE /api/admin/offers/:id` - Delete offer
- `PATCH /api/admin/offers/:id/reorder` - Reorder offers
- `POST /api/admin/destinations` - Create destination
- `POST /api/admin/destinations/:id` - Update destination
- `DELETE /api/admin/destinations/:id` - Delete destination

## 🎨 Design Features

- **Fixed Navbar** with backdrop blur and scroll effect
- **Hero Section** with staggered animations
- **Animated Stats Bar** with count-up effect
- **Offers Grid** with featured card spanning 2 columns
- **Destinations Grid** with hover-reveal interaction showing offer details
- **Why Us Section** with feature cards
- **Testimonials** with customer reviews
- **Newsletter** subscription with toast notifications
- **Responsive Design** - mobile-first approach

## 🔒 Security Features

- JWT tokens stored in httpOnly cookies
- Passwords hashed with ARGON2ID
- All SQL queries use prepared statements
- Image upload validation (type, size)
- CORS middleware with origin whitelist
- Input sanitization on all endpoints

## 📝 Key Interactions

### Destination Card Hover Effect
The most important UI interaction - on hover:
1. Destination name/flag fades out
2. Dark overlay appears
3. Offer details slide up with fade animation
4. Displays: title, description, duration, price, CTA button

### Admin Panel Features
- Full CRUD for offers and destinations
- Image upload with preview
- Toggle featured/active status
- Drag-to-reorder functionality (future enhancement)
- Real-time validation with Zod schemas

## 🌐 Language

All UI text is in **Albanian (Shqip)** to serve the Kosovo market.

## 📦 Build for Production

### Frontend
```bash
cd frontend
npm run build
```

### Backend
1. Set `JWT_SECRET` to a strong random string
2. Enable HTTPS and set `secure: true` in cookie options
3. Update `ALLOWED_ORIGINS` in config
4. Configure web server (Apache/Nginx) with proper rewrites

## 🐛 Troubleshooting

### CORS Issues
Make sure frontend URL is in `config.php` allowed origins.

### Database Connection Failed
Check MySQL credentials in `.env` and ensure database exists.

### Image Upload Fails
Verify `backend/public/uploads/` directory exists and is writable (chmod 755).

### JWT Token Invalid
Clear browser cookies and login again.

## 📄 License

Proprietary - Edona Travel © 2026

## 👥 Support

For support, email info@edonatravel.com or contact the development team.

---

**Built with ❤️ for Edona Travel**
