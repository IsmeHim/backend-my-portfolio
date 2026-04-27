# Backend สำหรับ Portfolio Dashboard

โปรเจกต์นี้เป็น API backend ที่สร้างด้วย Node.js และ Express สำหรับจัดการข้อมูล portfolio รวมถึง performance, skills, และ tags มีฟีเจอร์การ authentication, file upload, และเชื่อมต่อกับ MongoDB

## เทคโนโลยีที่ใช้

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT สำหรับ authentication
- Multer สำหรับ file upload
- bcrypt สำหรับ hash password
- CORS สำหรับ cross-origin requests

## การติดตั้งและรัน

1. ติดตั้ง dependencies: `npm install`
2. สร้างไฟล์ .env และกำหนดตัวแปร environment เช่น:
   - MONGO_URI: URL ของ MongoDB
   - JWT_SECRET: secret key สำหรับ JWT
   - PORT: port ที่ต้องการ (default 5000)
3. รันในโหมด development: `npm run dev`

## โครงสร้างโปรเจกต์

- `config/`: การตั้งค่า database และ multer
- `controllers/`: ฟังก์ชันจัดการ logic สำหรับแต่ละ entity (performance, skill, tag)
- `models/`: โมเดลข้อมูลสำหรับ Performance, Skill, Tags
- `routes/`: API routes สำหรับแต่ละ entity
- `middleware/`: middleware functions (เช่น authentication)
- `uploads/`: โฟลเดอร์สำหรับไฟล์ที่ upload

## API Endpoints

- `/api/performance`: จัดการข้อมูล performance
- `/api/skill`: จัดการข้อมูล skills
- `/api/tag`: จัดการข้อมูล tags
- `/uploads`: serve static files ที่ upload

## การพัฒนาเพิ่มเติม

โปรเจกต์นี้ใช้ auto-load routes จากโฟลเดอร์ routes/ และมี error handling สำหรับ multer