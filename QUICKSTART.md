# 🚀 Quick Start Guide

วิธีเริ่มต้นโปรเจค Dashboard Portfolio ในไม่กี่ขั้นตอน

---

## ✨ ขั้นตอนที่ 1: ติดตั้ง Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend/dashboard-portfolio
npm install
```

---

## ⚙️ ขั้นตอนที่ 2: ตั้งค่า Environment Variables

### Backend
สร้างไฟล์ `.env` ในโฟลเดอร์ backend:

```bash
# Copy from .env.example or create new
cp .env.example .env
```

แล้วแก้ไขไฟล์ `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
```

> **หมายเหตุ:** ตรวจสอบให้แน่ใจว่า MongoDB กำลังรันอยู่ (Local) หรือใช้ MongoDB Atlas

### Frontend
ไฟล์ config อยู่ที่ `public/config.js` - โดยปกติจะตั้งค่าไว้ให้ดีแล้ว:

```javascript
const API_URL = 'http://localhost:5000/api';
```

---

## 📁 ขั้นตอนที่ 3: สร้างโฟลเดอร์ที่จำเป็น

```bash
# ในโฟลเดอร์ backend
mkdir uploads
```

โฟลเดอร์นี้จะเก็บรูปภาพที่ผู้ใช้อัปโหลด

---

## 🎮 ขั้นตอนที่ 4: รันโปรเจค

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

**ผลลัพธ์ที่คาดหวัง:**
```
✅ MongoDB connected
Server running on port 5000
```

### Terminal 2 - Frontend
```bash
cd frontend/dashboard-portfolio
npm run dev
```

**ผลลัพธ์ที่คาดหวัง:**
```
VITE v7.2.2  ready in 123 ms

➜  Local:   http://localhost:5173/
```

---

## 🌐 ขั้นตอนที่ 5: เปิด Dashboard

เปิด Browser และไปที่:
```
http://localhost:5173/
```

ตอนนี้คุณพร้อมแล้ว! 🎉

---

## 🧪 ทดสอบ API (ตัวอย่าง)

### ใช้ curl
```bash
# ดึงข้อมูล Skills
curl http://localhost:5000/api/skills

# สร้าง Skill ใหม่
curl -X POST http://localhost:5000/api/skills \
  -H "Content-Type: application/json" \
  -d '{
    "name": "React",
    "icon": "https://example.com/react.svg",
    "categories": ["Frontend"]
  }'
```

### ใช้ Postman
1. สร้าง Request ใหม่
2. ตั้งค่า URL: `http://localhost:5000/api/skills`
3. เลือก Method: `GET`, `POST`, `PATCH`, หรือ `DELETE`
4. ส่ง Request

---

## ❌ การแก้ไขปัญหาทั่วไป

### Backend ไม่เชื่อมต่อ MongoDB

```bash
# ตรวจสอบว่า MongoDB กำลังรัน (Local)
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Frontend ไม่เชื่อมต่อ Backend

- ตรวจสอบว่า Backend กำลังรัน PORT 5000
- ตรวจสอบ CORS ใน Backend (ควรเป็น `*` สำหรับ development)
- ตรวจสอบ API_URL ใน `public/config.js`

### Port 5000 ถูกใช้งานแล้ว

เปลี่ยน PORT ใน `.env`:
```env
PORT=3000  # หรือ port อื่นๆ
```

### Vite Port 5173 ถูกใช้งานแล้ว

Vite จะใช้ port ถัดไปโดยอัตโนมัติ (5174, 5175, ฯลฯ)

---

## 📚 ไฟล์ README เพิ่มเติม

- [Main README](./README.md) - ข้อมูลทั่วไป
- [Backend README](./backend/README.md) - ข้อมูล API
- [Frontend README](./frontend/dashboard-portfolio/README.md) - ข้อมูล UI

---

## 🎯 สิ่งที่ถัดไป

หลังจากติดตั้งเรียบร้อยแล้ว:

1. **เรียนรู้โครงสร้าง** - อ่าน README files
2. **ทดสอบ API** - ใช้ Postman หรือ curl
3. **ปรับแต่ง Dashboard** - แก้ไข Components
4. **เพิ่ม Features** - ขยายระบบตามต้องการ
5. **Deploy** - นำขึ้น Production

---

## 🆘 ต้องการความช่วยเหลือ?

- ตรวจสอบ Console Logs ของ Backend และ Frontend
- ตรวจสอบ Browser DevTools (F12)
- อ่าน Error Messages อย่างละเอียด
- ดู Documentation ของแต่ละ Framework

---

**Happy Coding! 🚀**
