// ====================================================
// api.js — ตัวกลางคุยกับ Apps Script Backend
// ====================================================

const BACKEND_URL = 'https://script.google.com/u/0/home/projects/16bQg_iMVfCQCQT6ywEt7baIxOLBGix3J5IDYB6Qy8HaKUi1IOFqNmpZ1/edit';
// ตัวอย่าง: 'https://script.google.com/macros/s/AKfycb.../exec'

// ฟังก์ชันกลางสำหรับส่งคำสั่ง
async function callBackend(action, data = {}) {
  try {
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ action, data })
    });
    const result = await response.json();
    return result;
  } catch (error) {
    return { success: false, error: 'เชื่อมต่อ Server ไม่ได้: ' + error.message };
  }
}

// ====== AUTH ======
export async function loginAPI(username, password) {
  return await callBackend('login', { username, password });
}

// ====== STUDENTS ======
export async function getStudentsAPI(token, classId) {
  return await callBackend('getStudents', { token, classId });
}

// ====== GRADES ======
export async function getGradesAPI(token, subjectId, semester, year) {
  return await callBackend('getGrades', { token, subjectId, semester, year });
}

export async function saveGradeAPI(token, grade) {
  return await callBackend('saveGrade', { token, grade });
}

// ====== ATTENDANCE ======
export async function saveAttendanceAPI(token, subjectId, period, records) {
  return await callBackend('saveAttendance', { token, subjectId, period, records });
}

export async function getAttendanceAPI(token, studentId) {
  return await callBackend('getAttendance', { token, studentId });
}

// ====== SCHEDULE ======
export async function getScheduleAPI(token, classId, semester, year) {
  return await callBackend('getSchedule', { token, classId, semester, year });
}
