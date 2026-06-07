# 🎨 Frontend - Dashboard Portfolio

React + Vite Dashboard UI สำหรับจัดการ Skills, Projects, และ Tags

## 📋 สารบัญ
- [ติดตั้ง](#-ติดตั้ง)
- [การรัน](#-การรัน)
- [โครงสร้าง](#-โครงสร้าง)
- [Components](#-components)
- [Utilities](#-utilities)

---

## ✅ ติดตั้ง

```bash
cd frontend/dashboard-portfolio
npm install
```

### Dependencies ที่ติดตั้ง
```
✓ react@19.2.0              - UI library
✓ react-dom@19.2.0          - React DOM
✓ react-router-dom@7.9.6    - Routing
✓ vite@7.2.2                - Build tool
✓ tailwindcss@4.1.17        - CSS framework
✓ axios@1.13.2              - HTTP client
✓ lucide-react@0.554.0      - Icon library
✓ sonner@2.0.7              - Toast notifications
```

---

## 🎮 การรัน

### Development Mode
```bash
npm run dev
```

Output:
```
VITE v7.2.2  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

เปิด Browser ไปที่ `http://localhost:5173/`

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

---

## 📁 โครงสร้าง

```
src/
├── components/
│   ├── dashboard/
│   │   ├── AddPerformanceModal.jsx      # เพิ่มโปรเจค
│   │   ├── AddSkillModal.jsx            # เพิ่มสกิล
│   │   ├── AddTagModal.jsx              # เพิ่มแท็ก
│   │   ├── EditPerformanceModal.jsx     # แก้ไขโปรเจค
│   │   ├── EditSkillModal.jsx           # แก้ไขสกิล
│   │   ├── MultiSelectCats.jsx          # Multi-select หมวดหมู่
│   │   ├── MultiSelectTags.jsx          # Multi-select แท็ก
│   │   ├── Performance.jsx              # หน้า Projects
│   │   ├── Skills.jsx                   # หน้า Skills
│   │   └── Tags.jsx                     # หน้า Tags
│   ├── layouts/
│   │   └── DashBoardLayout.jsx         # Layout หลัก
│   ├── lib/
│   │   ├── api.js                      # API utilities
│   │   └── notify.js                   # Notification handler
│   └── pages/
│       ├── Home.jsx                    # หน้าแรก
│       └── NotFound.jsx                # 404 page
├── App.jsx                             # Main app
├── main.jsx                            # Entry point
└── index.css                           # Global styles
```

---

## 🎨 Components

### Dashboard Components

#### **Skills.jsx**
- แสดงรายการสกิล
- เพิ่ม/แก้ไข/ลบ สกิล
- ค้นหา/ฟิลเตอร์

#### **Performance.jsx**
- แสดงรายการโปรเจค
- อัปโหลดรูปภาพ
- เพิ่ม/แก้ไข/ลบ โปรเจค

#### **Tags.jsx**
- แสดงรายการแท็ก
- เพิ่ม/แก้ไข/ลบ แท็ก

#### **Modal Components**
- AddSkillModal.jsx
- EditSkillModal.jsx
- AddPerformanceModal.jsx
- EditPerformanceModal.jsx
- AddTagModal.jsx

#### **Multi-Select Components**
- MultiSelectCats.jsx - เลือกหมวดหมู่
- MultiSelectTags.jsx - เลือกแท็ก

---

## 🛠️ Utilities

### **lib/api.js**
Centralized API calls using Axios

```javascript
import { api } from '@/lib/api';

// Get all skills
const skills = await api.get('/skills');

// Create
await api.post('/skills', data);

// Update
await api.patch('/skills/id', data);

// Delete
await api.delete('/skills/id');
```

### **lib/notify.js**
Notification system using Sonner

```javascript
import { notify } from '@/lib/notify';

notify.success('Success!');
notify.error('Error!');
notify.info('Info');
notify.loading('Loading...');
```

---

## 🎨 Styling

### Tailwind CSS
- **Version:** 4.1.17
- **Utility-first CSS framework**
- ตัวอย่าง classes:

```jsx
<div className="container mx-auto p-4">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">
      Click me
    </button>
  </div>
</div>
```

---

## 📡 API Integration

### Base URL Configuration

ตั้งค่าใน `public/config.js`:

```javascript
const API_URL = 'http://localhost:5000/api';
export default API_URL;
```

---

## 🚀 Features

- ✅ Skills management
- ✅ Projects management
- ✅ Tags management
- ✅ Image upload
- ✅ Responsive design
- ✅ Modal dialogs
- ✅ Toast notifications
- ✅ Multi-select inputs

---

## 💡 Tips

✨ ใช้ React DevTools สำหรับ debug
✨ Monitor component renders
✨ Tree-shaking สำหรับ optimize bundle

---

**Dashboard Ready! 🚀**
