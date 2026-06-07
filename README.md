# 📊 Dashboard Portfolio System

ระบบ Dashboard Portfolio เป็นแอปพลิเคชันเว็บที่ใช้จัดการสกิล โปรเจค และ Tags สำหรับพอร์ตโฟลิโอส่วนบุคคล ประกอบด้วยส่วน Backend (Node.js/Express) และ Frontend (React/Vite)

## 🎯 คุณสมบัติหลัก

✅ **จัดการ Skills** - เพิ่ม, แก้ไข, ลบ สกิลพร้อมไอคอนและหมวดหมู่  
✅ **จัดการ Projects** - สร้างโปรเจค พร้อมคำอธิบาย รูปภาพ และลิงก์ Demo/GitHub  
✅ **จัดการ Tags** - ระบบแท็กเพื่อจัดระเบียบโปรเจค  
✅ **อัปโหลดรูปภาพ** - รองรับอัปโหลดรูปภาพสำหรับโปรเจค  
✅ **Dashboard UI** - อินเตอร์เฟซใช้งานง่าย สร้างด้วย React + Tailwind CSS  
✅ **API RESTful** - API ครบครันสำหรับทุกการดำเนินการ

---

## 🛠️ เทคโนโลยี

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js v5
- **Database:** MongoDB + Mongoose
- **File Upload:** Multer
- **Utilities:** dotenv, CORS, bcryptjs, JWT

### Frontend  
- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Routing:** React Router DOM
- **UI Icons:** Lucide React
- **Notifications:** Sonner

---

## 📁 โครงสร้างโปรเจค

```
nodejs/
├── backend/                    # Node.js Backend API
│   ├── config/                 # Configuration files
│   │   ├── db.js              # MongoDB connection
│   │   └── multerConfig.js    # File upload setup
│   ├── controllers/            # Business logic
│   │   ├── skillController.js
│   │   ├── performanceController.js
│   │   └── tag.js
│   ├── models/                 # Database schemas
│   │   ├── Skill.js
│   │   ├── Performance.js
│   │   └── Tags.js
│   ├── routes/                 # API routes
│   │   ├── skill.js
│   │   ├── performance.js
│   │   └── tag.js
│   ├── uploads/                # File upload storage
│   ├── index.js               # Server entry point
│   ├── package.json
│   └── .env                   # Environment variables
│
└── frontend/                   # React Frontend Dashboard
    └── dashboard-portfolio/
        ├── src/
        │   ├── components/     # React components
        │   │   ├── dashboard/  # Dashboard feature components
        │   │   ├── layouts/    # Layout components
        │   │   └── lib/        # Utilities (api.js, notify.js)
        │   ├── pages/          # Page components
        │   ├── App.jsx         # Main app component
        │   ├── main.jsx        # React DOM render
        │   └── index.css
        ├── public/
        │   └── config.js       # Frontend config
        ├── vite.config.js      # Vite configuration
        ├── package.json
        └── eslint.config.js
```

---

## 🚀 วิธีการใช้งาน

### ✅ ความต้องการก่อนติดตั้ง

- **Node.js** v16+ และ **npm** หรือ **yarn**
- **MongoDB** (Local หรือ MongoDB Atlas)
- **Git** (ถ้าต้องการ)

---

### 📦 Installation & Setup

#### 1️⃣ Clone หรือ Download โปรเจค

```bash
cd c:\forwork\React\nodejs
```

#### 2️⃣ ตั้งค่า Backend

```bash
cd backend
npm install
```

สร้างไฟล์ `.env` ในโฟลเดอร์ backend:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
# หรือใช้ MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

#### 3️⃣ ตั้งค่า Frontend

```bash
cd ../frontend/dashboard-portfolio
npm install
```

สร้างไฟล์ `.env.local` หรือแก้ไข `public/config.js`:

```javascript
// public/config.js
const API_URL = 'http://localhost:5000/api';
export default API_URL;
```

---

### 🎮 รันโปรเจค

#### Backend (Terminal 1)

```bash
cd backend
npm run dev
```

ผลลัพธ์:
```
Server running on port 5000
✅ MongoDB connected
```

#### Frontend (Terminal 2)

```bash
cd frontend/dashboard-portfolio
npm run dev
```

ผลลัพธ์:
```
VITE v7.2.2  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

เปิด Browser และไปที่ `http://localhost:5173/`

---

## 📡 API Endpoints

### Skills
```
GET    /api/skills              # ดึงข้อมูล Skills ทั้งหมด
GET    /api/skills/:id          # ดึง Skill ตาม ID
POST   /api/skills              # สร้าง Skill ใหม่
PATCH  /api/skills/:id          # อัปเดต Skill
DELETE /api/skills/:id          # ลบ Skill
```

### Performances (Projects)
```
GET    /api/performances        # ดึงข้อมูล Projects ทั้งหมด
GET    /api/performances/:id    # ดึง Project ตาม ID
POST   /api/performances        # สร้าง Project ใหม่ (รองรับ Upload รูป)
PATCH  /api/performances/:id    # อัปเดต Project
DELETE /api/performances/:id    # ลบ Project
```

### Tags
```
GET    /api/tags               # ดึงข้อมูล Tags ทั้งหมด
GET    /api/tags/:id           # ดึง Tag ตาม ID
POST   /api/tags               # สร้าง Tag ใหม่
PATCH  /api/tags/:id           # อัปเดต Tag
DELETE /api/tags/:id           # ลบ Tag
```

---

## 📊 Database Models

### Skill
```javascript
{
  name: String,              // ชื่อสกิล (unique)
  icon: String,              // ไอคอน URL (unique)
  href: String,              // ลิงก์ (optional)
  categories: [String],      // หมวดหมู่
  timestamps: true           // createdAt, updatedAt
}
```

### Performance
```javascript
{
  title: String,             // ชื่อโปรเจค
  description: String,       // คำอธิบาย
  imageUrl: String,          // URL รูปภาพ
  demoUrl: String,           // ลิงก์ Demo (optional)
  githubUrl: String,         // ลิงก์ GitHub (optional)
  tags: [String],            // Tags ของโปรเจค
  timestamps: true           // createdAt, updatedAt
}
```

### Tag
```javascript
{
  name: String,              // ชื่อแท็ก
  // โครงสร้างเพิ่มเติมตามต้องการ
  timestamps: true           // createdAt, updatedAt
}
```

---

## 🎨 Frontend Components

### Dashboard Pages
- **Skills** - จัดการสกิล เพิ่ม/แก้ไข/ลบ
- **Performance** - จัดการโปรเจค พร้อมอัปโหลดรูป
- **Tags** - จัดการแท็ก
- **Home** - หน้าแรก

### Features
- Modal สำหรับเพิ่มและแก้ไขข้อมูล
- Multi-select สำหรับหมวดหมู่และแท็ก
- ชี้แจงการแจ้งเตือน (Notifications) ด้วย Sonner
- ตัวจัดการ API ที่ส่วนกลาง (`lib/api.js`)

---

## 🔧 Scripts

### Backend
```bash
npm run dev       # รัน development server (ใช้ nodemon)
npm test          # รัน tests
```

### Frontend
```bash
npm run dev       # รัน development server
npm run build     # Build production
npm run lint      # ตรวจสอบ code style
npm run preview   # ดูตัวอย่าง production build
```

---

## 📝 ตัวอย่างการใช้ API

### สร้าง Skill ใหม่
```bash
POST http://localhost:5000/api/skills
Content-Type: application/json

{
  "name": "React",
  "icon": "https://example.com/react.svg",
  "categories": ["Frontend", "JavaScript"]
}
```

### สร้าง Performance ใหม่
```bash
POST http://localhost:5000/api/performances
Content-Type: multipart/form-data

image: <file>
title: "E-Commerce Website"
description: "Full-stack e-commerce application"
demoUrl: "https://demo.example.com"
githubUrl: "https://github.com/user/ecommerce"
tags: ["React", "Node.js", "MongoDB"]
```

---

## 🐛 การแก้ไขปัญหา

### MongoDB ไม่เชื่อมต่อ
- ตรวจสอบ `.env` ว่ามี `MONGODB_URI` ถูกต้อง
- ตรวจสอบ MongoDB daemon กำลังรันอยู่ (สำหรับ Local)
- ตรวจสอบ Connection String จาก MongoDB Atlas

### Frontend ไม่สามารถเชื่อมต่อ Backend
- ตรวจสอบ Backend กำลังรัน PORT 5000
- ตรวจสอบ `public/config.js` หรือ `.env.local` มี API_URL ถูกต้อง
- ตรวจสอบ CORS ใน Backend

### ปัญหา File Upload
- ตรวจสอบโฟลเดอร์ `backend/uploads` มีอยู่และสามารถเขียนได้
- ตรวจสอบขนาดรูปภาพไม่เกินลิมิต

---

## 📚 เอกสารเพิ่มเติม

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/dashboard-portfolio/README.md)

---

## 📄 License

ISC License - ใช้งานได้อย่างอิสระสำหรับโปรเจคส่วนตัว

---

## 💡 Tips

✨ ใช้ Postman หรือ Insomnia เพื่อทดสอบ API
✨ ใช้ MongoDB Compass เพื่อดูข้อมูลใน MongoDB
✨ ตรวจสอบ Console Logs ถ้าเกิดข้อผิดพลาด

---

**Happy Coding! 🎉**
