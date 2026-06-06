# Nutech SIMS PPOB REST API

Backend REST API untuk Nutech SIMS PPOB (Sistem Informasi Manajemen Pembayaran Publik Online) dengan fitur registrasi, login, manajemen saldo, top-up, dan transaksi pembayaran.

## 📋 Fitur

- ✅ User registration dan login dengan JWT authentication
- ✅ Manajemen profil user (get, update, upload foto)
- ✅ Sistem saldo dan top-up
- ✅ Pembayaran transaksi (pulsa, voucher game, pajak, listrik)
- ✅ Riwayat transaksi
- ✅ Banner informasi
- ✅ Daftar layanan pembayaran

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Authentication:** JWT (jsonwebtoken)
- **Security:** Bcryptjs for password hashing
- **File Upload:** Multer
- **Configuration:** Dotenv

## 📦 Prerequisites

- Node.js v14 atau lebih tinggi
- MySQL server running
- npm atau yarn

## 🚀 Installation

1. **Clone repository**
```bash
git clone https://github.com/muhammadhardiansyah/nutech-backend.git
cd nutech-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup database**
```bash
mysql -u root < ddl.sql
```

4. **Setup environment variables**
```bash
cp .env.example .env
```
Edit `.env` dengan konfigurasi database Anda:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=nutech_wallet
JWT_SECRET=your_secret_key
```

5. **Run server**
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /registration` - Register user baru
- `POST /login` - Login user

### Profile
- `GET /profile` - Get profile user (protected)
- `PUT /profile/update` - Update profile (protected)
- `PUT /profile/image` - Upload foto profil (protected)

### Information
- `GET /banner` - Get daftar banner
- `GET /services` - Get daftar layanan (protected)

### Transaction
- `GET /balance` - Get saldo user (protected)
- `POST /topup` - Top-up saldo (protected)
- `POST /transaction` - Bayar transaksi (protected)
- `GET /transaction/history` - Get riwayat transaksi (protected)

## 🔐 Authentication

API menggunakan JWT (JSON Web Token) untuk protected routes. Include token di header:

```bash
Authorization: Bearer {token}
```

## 📝 Request Examples

### Registration
```bash
POST /registration
Content-Type: application/json

{
  "email": "user@nutech.com",
  "first_name": "John",
  "last_name": "Doe",
  "password": "password123"
}
```

### Login
```bash
POST /login
Content-Type: application/json

{
  "email": "user@nutech.com",
  "password": "password123"
}
```

### Top-up
```bash
POST /topup
Authorization: Bearer {token}
Content-Type: application/json

{
  "top_up_amount": 50000
}
```

### Payment
```bash
POST /transaction
Authorization: Bearer {token}
Content-Type: application/json

{
  "service_code": "PULSA"
}
```

### Upload Foto Profil
```bash
PUT /profile/image
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: <image file (JPEG/PNG max 2MB)>
```

## 📊 Database Schema

Database DDL tersedia di `ddl.sql`. Schema mencakup:
- `users` - User data dengan balance
- `services` - Daftar layanan pembayaran
- `banners` - Banner informasi
- `transactions` - Riwayat transaksi

## 🔄 Response Format

Semua response menggunakan format standard:

### Success Response
```json
{
  "status": 0,
  "message": "Success message",
  "data": {
    "key": "value"
  }
}
```

### Error Response
```json
{
  "status": 102,
  "message": "Error message",
  "data": null
}
```

### Status Codes
- `0` - Success
- `102` - Invalid request/validation error
- `103` - Authentication failed
- `108` - Token invalid/expired
- `500` - Server error

## 📂 Project Structure

```
nutech-backend/
├── config/
│   └── db.js              # Database connection
├── controllers/
│   ├── membershipController.js
│   ├── transactionController.js
│   └── informationController.js
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── upload.js          # File upload validation
├── routes/
│   └── api.js             # API routes
├── uploads/               # Uploaded files storage
├── server.js              # Entry point
├── package.json
├── .env.example
├── .gitignore
└── ddl.sql                # Database schema
```

## ⚙️ Configuration

### Environment Variables (.env)
```env
PORT=3000                           # Server port
DB_HOST=localhost                   # MySQL host
DB_USER=root                        # MySQL user
DB_PASSWORD=                        # MySQL password
DB_NAME=nutech_wallet              # Database name
JWT_SECRET=supersecretkeynutech    # JWT secret key
```

## 📋 Error Handling

API menangani berbagai error case:
- Validasi input (email format, password length)
- Duplikasi email
- Autentikasi gagal
- Insufficient balance
- Invalid service code
- File upload errors

## 🔒 Security Features

- ✅ Password hashing dengan bcryptjs
- ✅ JWT authentication untuk protected routes
- ✅ Input validation dan sanitization
- ✅ CORS enabled
- ✅ File type validation untuk uploads
- ✅ File size limit (max 2MB)
- ✅ Prepared statements untuk SQL injection prevention

## 📖 API Documentation

Dokumentasi lengkap API tersedia di [API Doc Swagger](https://api-doc-tht.nutech-integrasi.com)

## 🐛 Troubleshooting

### Connection refused
```
Error: ECONNREFUSED
```
**Solution:** Pastikan MySQL server berjalan
```bash
mysql -u root -p
```

### Module not found
```
Error: Cannot find module 'express'
```
**Solution:** Install dependencies
```bash
npm install
```

### Database error
```
Error: Unknown database 'nutech_wallet'
```
**Solution:** Jalankan DDL
```bash
mysql -u root < ddl.sql
```

## 📝 License

ISC License

## 👤 Author

Muhammad Hardiansyah

## 📧 Contact

Email: m.hardiansyah24@gmail.com

---

**Created:** June 2026
**Last Updated:** June 2026
