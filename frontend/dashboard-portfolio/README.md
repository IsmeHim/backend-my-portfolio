# Frontend สำหรับ Portfolio Dashboard

โปรเจกต์นี้เป็น React application ที่ใช้ Vite เป็น build tool สำหรับ dashboard ในการจัดการ portfolio รวมถึง performance, skills, และ tags มี UI ที่สวยงามด้วย Tailwind CSS และฟีเจอร์การแจ้งเตือน

## เทคโนโลยีที่ใช้

- React 19
- Vite (สำหรับ fast development และ build)
- Tailwind CSS (สำหรับ styling)
- React Router DOM (สำหรับ routing)
- Axios (สำหรับ API calls)
- Lucide React (สำหรับ icons)
- Sonner (สำหรับ toast notifications)

## การติดตั้งและรัน

1. ติดตั้ง dependencies: `npm install`
2. รันในโหมด development: `npm run dev`
3. สร้าง build สำหรับ production: `npm run build`
4. ดู preview ของ build: `npm run preview`
5. ตรวจสอบ lint: `npm run lint`

## โครงสร้างโปรเจกต์

- `src/components/dashboard/`: คอมโพเนนต์สำหรับจัดการ performance, skills, tags รวมถึง modals สำหรับเพิ่มและแก้ไข
- `src/components/layouts/`: layout สำหรับ dashboard
- `src/components/pages/`: หน้า Home และ NotFound
- `src/lib/`: utilities เช่น api.js สำหรับเรียก API และ notify.js สำหรับการแจ้งเตือน
- `public/`: static assets และ config

## ฟีเจอร์หลัก

- จัดการ Skills: เพิ่ม, แก้ไข, ลบ skills
- จัดการ Performance: เพิ่ม, แก้ไข, ลบ performance records
- จัดการ Tags: เพิ่ม, แก้ไข, ลบ tags สำหรับ categorize
- Multi-select components สำหรับเลือก categories และ tags
- Responsive design ด้วย Tailwind CSS
- Toast notifications สำหรับ feedback ผู้ใช้

## การพัฒนาเพิ่มเติม

โปรเจกต์นี้ใช้ ESLint สำหรับ code quality และ Hot Module Replacement (HMR) ใน Vite สำหรับ development ที่รวดเร็ว
