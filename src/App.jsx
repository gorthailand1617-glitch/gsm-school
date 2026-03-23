// เพิ่มบรรทัดนี้ที่บนสุดของไฟล์ (บรรทัดแรก)
import { loginAPI, getStudentsAPI, getGradesAPI, saveGradeAPI, saveAttendanceAPI } from './api.js';

// แก้ฟังก์ชัน handleLogin ใน LoginPage
const handleLogin = async () => {
  setLoading(true);
  setError('');

  // เรียก Backend จริง
  const result = await loginAPI(username, password);

  if (result.success) {
    // บันทึก token ไว้ใช้ต่อ
    localStorage.setItem('gsm_token', result.token);
    localStorage.setItem('gsm_user', JSON.stringify(result.user));
    onLogin(result.user.role, result.user);
  } else {
    setError(result.error || 'ล็อกอินไม่สำเร็จ');
  }
  setLoading(false);
};
```

> 💡 **หมายเหตุ:** การแก้ไข App.jsx ทั้งหมดอาจซับซ้อน — แนะนำให้ทำทีละส่วน เริ่มจาก Login ก่อน ทดสอบให้ผ่าน แล้วค่อยทำส่วนต่อไป

---

# 🅓 PHASE D — ทดสอบระบบ

## D1. ทดสอบ Apps Script ก่อน

1. ใน Apps Script คลิกเมนู **"Run"**
2. เลือกฟังก์ชัน `handleLogin` (พิมพ์ทดสอบใน Editor ก่อน)
3. ดู **"Execution log"** ด้านล่าง ว่าทำงานถูกต้องไหม

## D2. ทดสอบผ่านเว็บ

1. รอ Vercel อัปเดต (หลัง Commit GitHub ประมาณ 2 นาที)
2. เปิดเว็บ → ลองล็อกอินด้วย `admin / 1234`
3. ถ้าเข้าได้ → ✅ ระบบทำงานแล้ว!

---

## 🔄 สรุปขั้นตอนทั้งหมด
```
A. Google Sheets
   └── สร้าง 5 Sheets: Users, Students, Grades, Attendance, Schedule
   └── กรอก Header และข้อมูลตัวอย่าง
   └── จด Spreadsheet ID

B. Apps Script
   └── สร้าง 5 ไฟล์: Code.gs, Auth.gs, Students.gs, Grades.gs, Attendance.gs
   └── ใส่ Spreadsheet ID ใน Code.gs
   └── Deploy เป็น Web App → จด URL

C. แก้ React App (GitHub)
   └── สร้าง src/api.js → ใส่ Apps Script URL
   └── แก้ App.jsx ให้ใช้ api.js

D. ทดสอบ
   └── ล็อกอิน admin/1234 → ต้องเข้าได้
   └── ทดสอบเช็คชื่อ / กรอกคะแนน → ต้องบันทึกลง Sheets
