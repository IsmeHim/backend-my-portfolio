# 🚀 Backend - Portfolio Dashboard API

Node.js/Express REST API สำหรับจัดการ Skills, Projects (Performance), และ Tags

## 📋 สารบัญ
- [ติดตั้ง](#-ติดตั้ง)
- [ตั้งค่า](#-ตั้งค่า)
- [การรัน](#-การรัน)
- [API Endpoints](#-api-endpoints)
- [Models](#-models)
- [File Upload](#-file-upload)

---

## ✅ ติดตั้ง

```bash
cd backend
npm install
```

### Dependencies ที่ติดตั้ง
```
✓ express@5.1.0         - Web framework
✓ mongoose@8.20.0       - MongoDB ODM
✓ cors@2.8.5            - Cross-Origin Resource Sharing
✓ multer@2.0.2          - File upload middleware
✓ dotenv@17.2.3         - Environment variables
✓ bcryptjs@3.0.3        - Password hashing
✓ jsonwebtoken@9.0.2    - JWT authentication
✓ nodemon@3.1.11        - Dev auto-reload
```

---

## ⚙️ ตั้งค่า

### 1. สร้างไฟล์ `.env`

```bash
# .env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
```

### MongoDB Connection Options

**Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
```

**MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```

### 2. โฟลเดอร์ที่ต้องสร้าง

```bash
mkdir uploads    # สำหรับเก็บไฟล์ที่อัปโหลด
```

---

## 🎮 การรัน

### Development Mode (with auto-reload)
```bash
npm run dev
```

Output:
```
> backend@1.0.0 dev
> nodemon index.js

[nodemon] 3.1.11
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,json
✅ MongoDB connected
Server running on port 5000
```

### Production Mode
```bash
npm start  # หรือ node index.js
```

---

## 📡 API Endpoints

Base URL: `http://localhost:5000/api`

### Skills Endpoints

#### GET /skills
ดึงข้อมูล Skills ทั้งหมด
```bash
curl http://localhost:5000/api/skills
```

**Response:**
```json
[
  {
    "_id": "67890abc",
    "name": "React",
    "icon": "https://example.com/react.svg",
    "href": "https://react.dev",
    "categories": ["Frontend", "JavaScript"],
    "createdAt": "2026-06-07T10:00:00Z",
    "updatedAt": "2026-06-07T10:00:00Z"
  }
]
```

#### GET /skills/:id
ดึง Skill ตาม ID

#### POST /skills
สร้าง Skill ใหม่

**Request Body:**
```json
{
  "name": "React",
  "icon": "https://example.com/react.svg",
  "categories": ["Frontend", "JavaScript"]
}
```

#### PATCH /skills/:id
อัปเดต Skill

#### DELETE /skills/:id
ลบ Skill

---

### Performances (Projects) Endpoints

#### GET /performances
ดึงข้อมูล Projects ทั้งหมด

#### GET /performances/:id
ดึง Project ตาม ID

#### POST /performances
สร้าง Project ใหม่ (รองรับ File Upload)

**Form Data:**
```
image:        File
title:        String
description:  String
demoUrl:      String (optional)
githubUrl:    String (optional)
tags:         Array[String]
```

#### PATCH /performances/:id
อัปเดต Project

#### DELETE /performances/:id
ลบ Project

---

### Tags Endpoints

#### GET /tags
ดึงข้อมูล Tags ทั้งหมด

#### GET /tags/:id
ดึง Tag ตาม ID

#### POST /tags
สร้าง Tag ใหม่

#### PATCH /tags/:id
อัปเดต Tag

#### DELETE /tags/:id
ลบ Tag

---

## 📊 Models (Database Schemas)

### Skill Model
```javascript
{
  name: { type: String, required: true, unique: true, trim: true },
  icon: { type: String, required: true, unique: true },
  href: { type: String },
  categories: [String],
  timestamps: true
}
```

### Performance Model
```javascript
{
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  imageUrl: { type: String, required: true },
  demoUrl: { type: String },
  githubUrl: { type: String },
  tags: [String],
  timestamps: true
}
```

### Tag Model
```javascript
{
  name: String,
  timestamps: true
}
```

---

## 📤 File Upload

### Multer Configuration
- **Upload Folder:** `backend/uploads`
- **Max Size:** 10MB
- **Naming:** `timestamp-filename.ext`

### Access Uploaded Files
```
http://localhost:5000/uploads/1717756800000-image.jpg
```

---

## 🔧 โครงสร้างโปรเจคต์

```
backend/
├── config/
│   ├── db.js              # MongoDB connection
│   └── multerConfig.js    # Multer setup
├── controllers/           # Business logic
├── models/                # Database schemas
├── routes/                # API routes
├── uploads/               # Uploaded files
├── index.js
├── package.json
└── .env
```

---

## 💡 Tips & Best Practices

✨ ใช้ MongoDB Compass เพื่อดูข้อมูล
✨ ใช้ Postman เพื่อทดสอบ API
✨ ตรวจสอบ console logs
✨ เพิ่ม Authentication/JWT สำหรับ production

---

**API Server Ready! 🚀**