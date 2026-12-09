// ==================== 1. ข้อมูลเริ่มต้น (Mock Database) ====================
const STORAGE_KEY = 'math_seminar_system_v1';

const defaultState = {
  maxQuota: 3,
  rubricWeights: { math: 50, pres: 30, qa: 20 },
  users: {
    student: {
      id: 'student',
      role: 'student',
      name: 'นายธนากร คณิตศาสตร์',
      code: '65010123',
      email: 'thanakorn.k65@nu.ac.th',
      phone: '081-234-5678',
      avatar: 'https://ui-avatars.com/api/?name=Thanakorn&background=f97316&color=fff&size=128'
    },
    advisor1: {
      id: 'advisor1',
      role: 'advisor',
      name: 'รศ.ดร.สมชาย ใจดี',
      code: 'รองศาสตราจารย์',
      email: 'somchai.j@nu.ac.th',
      phone: '055-963-001',
      expertise: 'ทฤษฎีกราฟ (Graph Theory), การหาค่าเหมาะที่สุด (Optimization), คณิตศาสตร์เชิงการจัด',
      avatar: 'https://ui-avatars.com/api/?name=Somchai&background=334155&color=fff&size=128'
    },
    advisor2: {
      id: 'advisor2',
      role: 'advisor',
      name: 'ผศ.ดร.วิภาดา รักเรียน',
      code: 'ผู้ช่วยศาสตราจารย์',
      email: 'wipada.r@nu.ac.th',
      phone: '055-963-002',
      expertise: 'การวิเคราะห์เชิงตัวเลข (Numerical Analysis), สมการเชิงอนุพันธ์, แบบจำลองทางคณิตศาสตร์',
      avatar: 'https://ui-avatars.com/api/?name=Wipada&background=334155&color=fff&size=128'
    },
    admin: {
      id: 'admin',
      role: 'admin',
      name: 'อ.ดร.กิตติพงษ์ ประจำวิชา',
      code: 'อาจารย์ผู้รับผิดชอบรายวิชา',
      email: 'kittipong.a@nu.ac.th',
      phone: '055-963-009',
      expertise: 'พีชคณิตนามธรรม (Abstract Algebra)',
      avatar: 'https://ui-avatars.com/api/?name=Admin&background=ea580c&color=fff&size=128'
    }
  },
  // คำขอเลือกที่ปรึกษา
  advisorRequests: [
    {
      id: 'req1',
      studentId: 'student',
      studentName: 'นายธนากร คณิตศาสตร์ (65010123)',
      advisorId: 'advisor1',
      note: 'สนใจทำสัมมนาเกี่ยวกับ Graph Coloring และการประยุกต์จัดตารางสอนครับ',
      status: 'approved' // pending | approved | rejected
    }
  ],
  // หัวข้อและความคืบหน้าของนิสิต
  topics: {
    student: {
      studentId: 'student',
      studentName: 'นายธนากร คณิตศาสตร์',
      studentCode: '65010123',
      topicTh: 'การระบายสีกราฟและการประยุกต์ใช้ในการจัดตารางสอบ',
      topicEn: 'Graph Coloring and Its Applications in Exam Timetabling',
      abstract: 'ศึกษาอัลกอริทึมการระบายสีจุดยอดของกราฟเพื่อลดความซ้ำซ้อนของตารางสอบในภาควิชา',
      currentStep: 1, // 0: เลือกที่ปรึกษา, 1: ส่งหัวข้อ, 2: ทำสไลด์, 3: เล่มสมบูรณ์
      steps: [
        { name: '1. มีอาจารย์ที่ปรึกษาแล้ว', status: 'ผ่าน', link: 'ยืนยันในระบบแล้ว', comment: 'ยินดีต้อนรับสู่กลุ่มสัมมนา' },
        { name: '2. ส่งหัวข้อวิจัยและบทคัดย่อ', status: 'รอตรวจ', link: 'https://drive.google.com/file/d/example-proposal', comment: '' },
        { name: '3. เริ่มต้นทำสไลด์นำเสนอ', status: 'ยังไม่ส่ง', link: '', comment: '' },
        { name: '4. ส่งเล่มรายงานฉบับสมบูรณ์', status: 'ยังไม่ส่ง', link: '', comment: '' }
      ]
    }
  },
  // การสอบและผลประเมิน
  exams: {
    student: {
      studentId: 'student',
      studentName: 'นายธนากร คณิตศาสตร์',
      advisorId: 'advisor1',
      committeeId: 'advisor2',
      dateTime: '2026-12-20T09:30',
      room: 'ห้อง SC1-204 อาคารคณิตศาสตร์',
      notified: true,
      scores: {
        // advisorId: { math, pres, qa, feedback }
      }
    }
  },
  // เอกสารกลาง
  documents: [
    { id: 'd1', title: 'แบบฟอร์มขออนุมัติหัวข้อสัมมนา (ส.01)', category: 'แบบฟอร์มคำร้อง', url: 'form-s01.pdf', updatedAt: '2026-11-15' },
    { id: 'd2', title: 'เทมเพลตรายงานสัมมนา ภาควิชาคณิตศาสตร์ (LaTeX)', category: 'เทมเพลต LaTeX / Word', url: 'math-seminar-latex.zip', updatedAt: '2026-11-20' },
    { id: 'd3', title: 'เกณฑ์การให้คะแนนสอบสัมมนา', category: 'เกณฑ์การให้คะแนน', url: 'rubric-2569.pdf', updatedAt: '2026-12-01' }
  ],
  // ประกาศข่าวสาร
  announcements: [
    { id: 'n1', title: 'กำหนดการส่งหัวข้อสัมมนาและบทคัดย่อ ภาคเรียนที่ 2', content: 'ให้นิสิตทุกคนยืนยันอาจารย์ที่ปรึกษาและกรอกชื่อหัวข้อภาษาไทย-อังกฤษ ภายในวันที่ 15 ธันวาคม 2569', pinned: true, date: '2026-12-01' },
    { id: 'n2', title: 'เปิดให้ดาวน์โหลดเทมเพลต LaTeX เวอร์ชันใหม่แล้ว', content: 'สามารถดาวน์โหลดได้ในเมนูเอกสารกลาง', pinned: false, date: '2026-12-05' }
  ],
  // กำหนดการสำคัญ
  timeline: [
    { id: 't1', title: 'วันสุดท้ายของการเลือกอาจารย์ที่ปรึกษา', date: '2026-12-12' },
    { id: 't2', title: 'ส่งหัวข้อสัมมนาและบทคัดย่อ', date: '2026-12-15' },
    { id: 't3', title: 'ช่วงสอบนำเสนอสัมมนาปลายภาค', date: '2026-12-20' }
  ]
};

let state = loadState();
let currentRole = 'student';
let selectedStepIndex = 1;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultState));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetDemoData() {
  if (confirm('ต้องการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นใช่หรือไม่?')) {
    localStorage.removeItem(STORAGE_KEY);
    state = JSON.parse(JSON.stringify(defaultState));
    renderAll();
  }
}

// ==================== 2. การสลับบทบาทและแท็บ ====================
function switchRole() {
  currentRole = document.getElementById('roleSelect').value;
  renderAll();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

function renderAll() {
  const user = state.users[currentRole];
  const roleLabel = { student: 'นิสิต', advisor: 'อาจารย์', admin: 'แอดมิน' }[user.role];
  document.getElementById('currentUserBadge').textContent = `${roleLabel}: ${user.name}`;

  renderAdvisorsTab();
  renderProgressTab();
  renderExamTab();
  renderDocsTab();
  renderProfileTab();
  renderNewsTab();
}

// ==================== 3. โมดูล 1: เลือกอาจารย์ที่ปรึกษา ====================
function getAdvisorList() {
  return Object.values(state.users).filter(u => u.role === 'advisor');
}

function getAdvisorApprovedCount(advisorId) {
  return state.advisorRequests.filter(r => r.advisorId === advisorId && r.status === 'approved').length;
}

function renderAdvisorsTab() {
  const user = state.users[currentRole];
  const advisors = getAdvisorList();

  // แอดมิน
  const adminBox = document.getElementById('adminAdvisorControl');
  if (user.role === 'admin') {
    adminBox.classList.remove('hidden');
    document.getElementById('adminMaxQuota').value = state.maxQuota;
    document.getElementById('adminAssignStudent').innerHTML = `<option value="student">${state.users.student.name}</option>`;
    document.getElementById('adminAssignAdvisor').innerHTML = advisors.map(a => `<option value="${a.id}">${a.name}</option>`).join('');
  } else {
    adminBox.classList.add('hidden');
  }

  // สถานะคำขอของนิสิต
  const stuStatusBox = document.getElementById('studentAdvisorStatus');
  if (user.role === 'student') {
    stuStatusBox.classList.remove('hidden');
    const myReq = state.advisorRequests.find(r => r.studentId === user.id);
    if (!myReq) {
      stuStatusBox.innerHTML = `<strong>สถานะปัจจุบัน:</strong> ยังไม่ได้เลือกอาจารย์ที่ปรึกษา กรุณากดส่งคำขอให้อาจารย์ด้านล่าง`;
    } else {
      const adv = state.users[myReq.advisorId];
      const badgeMap = {
        pending: '<span class="status-badge status-pending">รอการตอบรับ</span>',
        approved: '<span class="status-badge status-approved">อนุมัติแล้ว</span>',
        rejected: '<span class="status-badge status-rejected">ปฏิเสธ - กรุณาเลือกใหม่</span>'
      };
      stuStatusBox.innerHTML = `
        <div class="flex-between">
          <div>
            <strong>อาจารย์ที่เลือก:</strong> ${adv.name} &nbsp; ${badgeMap[myReq.status]}
            <div class="subtitle mt-10">ข้อความที่ส่ง: "${myReq.note}"</div>
          </div>
          ${myReq.status === 'rejected' ? `<button class="btn-outline btn-sm" onclick="cancelRequest('${myReq.id}')">ล้างสถานะเพื่อเลือกใหม่</button>` : ''}
        </div>
      `;
    }
  } else {
    stuStatusBox.classList.add('hidden');
  }

  // รายการคำขอของอาจารย์
  const advReqBox = document.getElementById('advisorRequestsBox');
  if (user.role === 'advisor') {
    advReqBox.classList.remove('hidden');
    const reqs = state.advisorRequests.filter(r => r.advisorId === user.id);
    const listEl = document.getElementById('advisorRequestsList');
    if (reqs.length === 0) {
      listEl.innerHTML = '<p class="subtitle">ยังไม่มีคำขอจากนิสิตในขณะนี้</p>';
    } else {
      listEl.innerHTML = reqs.map(r => `
        <div class="flex-between" style="padding:12px 0; border-bottom:1px solid var(--border-gray);">
          <div>
            <strong>${r.studentName}</strong>
            <p class="subtitle">หัวข้อ/แนะนำตัว: ${r.note}</p>
          </div>
          <div>
            ${r.status === 'pending' ? `
              <button class="btn-success btn-sm" onclick="respondRequest('${r.id}', 'approved')">อนุมัติ</button>
              <button class="btn-danger btn-sm" onclick="respondRequest('${r.id}', 'rejected')">ปฏิเสธ</button>
            ` : `<span class="status-badge ${r.status === 'approved' ? 'status-approved' : 'status-rejected'}">${r.status === 'approved' ? 'อนุมัติแล้ว' : 'ปฏิเสธแล้ว'}</span>`}
          </div>
        </div>
      `).join('');
    }
  } else {
    advReqBox.classList.add('hidden');
  }

  // การ์ดอาจารย์ทั้งหมด
  const myActiveReq = state.advisorRequests.find(r => r.studentId === 'student' && r.status !== 'rejected');
  document.getElementById('advisorGrid').innerHTML = advisors.map(adv => {
    const used = getAdvisorApprovedCount(adv.id);
    const free = Math.max(0, state.maxQuota - used);
    const isFull = free === 0;

    let actionBtn = '';
    if (user.role === 'student') {
      if (myActiveReq) {
        actionBtn = `<button class="btn-outline" disabled>${myActiveReq.advisorId === adv.id ? 'ส่งคำขอแล้ว' : 'มีรายการคำขออยู่แล้ว'}</button>`;
      } else if (isFull) {
        actionBtn = `<button class="btn-outline" disabled>โควตาเต็ม</button>`;
      } else {
        actionBtn = `<button class="btn-primary" onclick="openRequestAdvisorModal('${adv.id}')">ส่งคำขอเลือกที่ปรึกษา</button>`;
      }
    }

    return `
      <div class="advisor-card">
        <div>
          <div class="flex-between mb-10">
            <span class="quota-pill ${isFull ? 'quota-full' : 'quota-ok'}">ว่าง ${free}/${state.maxQuota} คน</span>
            <small class="subtitle">${adv.code}</small>
          </div>
          <h4>${adv.name}</h4>
          <p class="subtitle mt-10"><strong>ความเชี่ยวชาญ:</strong> ${adv.expertise}</p>
          <p class="subtitle mt-10">อีเมล: ${adv.email}</p>
        </div>
        <div class="mt-20">${actionBtn}</div>
      </div>
    `;
  }).join('');
}

function openRequestAdvisorModal(advisorId) {
  const adv = state.users[advisorId];
  openModal(`ส่งคำขอที่ปรึกษา: ${adv.name}`, `
    <div class="form-group">
      <label>หัวข้อที่สนใจเบื้องต้น หรือ ข้อความแนะนำตัวสั้นๆ</label>
      <textarea id="reqNoteInput" rows="3" placeholder="เช่น สนใจศึกษาด้านคณิตศาสตร์ประยุกต์ เคยเรียนวิชา..."></textarea>
    </div>
    <button class="btn-primary" onclick="submitAdvisorRequest('${advisorId}')">ยืนยันส่งคำขอ</button>
  `);
}

function submitAdvisorRequest(advisorId) {
  const note = document.getElementById('reqNoteInput').value.trim() || 'ขอความอนุเคราะห์เป็นที่ปรึกษาสัมมนาครับ/ค่ะ';
  state.advisorRequests = state.advisorRequests.filter(r => r.studentId !== 'student');
  state.advisorRequests.push({
    id: 'req_' + Date.now(),
    studentId: 'student',
    studentName: `${state.users.student.name} (${state.users.student.code})`,
    advisorId,
    note,
    status: 'pending'
  });
  saveState();
  closeModal();
  renderAll();
}

function cancelRequest(reqId) {
  state.advisorRequests = state.advisorRequests.filter(r => r.id !== reqId);
  saveState();
  renderAll();
}

function respondRequest(reqId, decision) {
  const req = state.advisorRequests.find(r => r.id === reqId);
  if (!req) return;
  if (decision === 'approved') {
    const used = getAdvisorApprovedCount(req.advisorId);
    if (used >= state.maxQuota) {
      alert('ไม่สามารถอนุมัติได้ เนื่องจากโควตาของท่านเต็มแล้ว');
      return;
    }
    state.topics[req.studentId].steps[0].status = 'ผ่าน';
    state.exams[req.studentId].advisorId = req.advisorId;
  }
  req.status = decision;
  saveState();
  renderAll();
}

function updateGlobalQuota() {
  const val = parseInt(document.getElementById('adminMaxQuota').value, 10);
  if (val > 0) {
    state.maxQuota = val;
    saveState();
    renderAll();
    alert('อัปเดตโควตาสูงสุดเรียบร้อยแล้ว');
  }
}

function adminForceAssign() {
  const stuId = document.getElementById('adminAssignStudent').value;
  const advId = document.getElementById('adminAssignAdvisor').value;
  state.advisorRequests = state.advisorRequests.filter(r => r.studentId !== stuId);
  state.advisorRequests.push({
    id: 'req_' + Date.now(),
    studentId: stuId,
    studentName: `${state.users[stuId].name} (${state.users[stuId].code})`,
    advisorId: advId,
    note: '[จับคู่โดยอาจารย์ประจำวิชา]',
    status: 'approved'
  });
  state.exams[stuId].advisorId = advId;
  saveState();
  renderAll();
  alert('จับคู่อาจารย์ที่ปรึกษาให้นิสิตเรียบร้อยแล้ว');
}

// ==================== 4. โมดูล 2: หัวข้อและความคืบหน้า ====================
function renderProgressTab() {
  const user = state.users[currentRole];
  document.getElementById('studentProgressView').classList.toggle('hidden', user.role !== 'student');
  document.getElementById('advisorProgressView').classList.toggle('hidden', user.role !== 'advisor');
  document.getElementById('adminProgressView').classList.toggle('hidden', user.role !== 'admin');

  const topic = state.topics.student;

  if (user.role === 'student') {
    document.getElementById('topicTh').value = topic.topicTh;
    document.getElementById('topicEn').value = topic.topicEn;
    document.getElementById('topicAbstract').value = topic.abstract;

    // Stepper
    document.getElementById('progressStepper').innerHTML = topic.steps.map((s, idx) => `
      <div class="step-item ${s.status === 'ผ่าน' ? 'done' : ''} ${selectedStepIndex === idx ? 'current' : ''}" onclick="selectStep(${idx})">
        <div>${s.name}</div>
        <small>[${s.status}]</small>
      </div>
    `).join('');

    const activeStep = topic.steps[selectedStepIndex];
    document.getElementById('progressStepForm').innerHTML = `
      <h4>${activeStep.name} — สถานะ: <span class="status-badge ${activeStep.status === 'ผ่าน' ? 'status-approved' : 'status-pending'}">${activeStep.status}</span></h4>
      <div class="form-group mt-10">
        <label>แนบไฟล์ (PDF) หรือวางลิงก์ (Google Drive) สำหรับขั้นตอนนี้</label>
        <input type="text" id="stepLinkInput" value="${activeStep.link}" placeholder="https://drive.google.com/..." />
      </div>
      <button class="btn-primary btn-sm" onclick="submitStepWork(${selectedStepIndex})">ส่งงานให้อาจารย์พิจารณา</button>
      <div class="mt-10" style="background:#fff; padding:10px; border-radius:6px; border:1px solid var(--border-gray);">
        <strong>คอมเมนต์จากอาจารย์ที่ปรึกษา:</strong> ${activeStep.comment || 'ยังไม่มีข้อเสนอแนะ'}
      </div>
    `;
  }

  if (user.role === 'advisor') {
    const myStudents = state.advisorRequests.filter(r => r.advisorId === user.id && r.status === 'approved');
    const container = document.getElementById('advisorStudentList');
    if (myStudents.length === 0) {
      container.innerHTML = '<p class="subtitle">ยังไม่มีนิสิตในความดูแลที่ได้รับการอนุมัติ</p>';
    } else {
      container.innerHTML = myStudents.map(s => {
        const t = state.topics[s.studentId];
        return `
          <div style="border:1px solid var(--border-gray); border-radius:8px; padding:16px; margin-bottom:14px;">
            <h4>${t.studentName} (${t.studentCode})</h4>
            <p><strong>หัวข้อ (TH):</strong> ${t.topicTh}</p>
            <p><strong>หัวข้อ (EN):</strong> ${t.topicEn}</p>
            <div class="mt-10">
              ${t.steps.map((st, idx) => `
                <div class="flex-between" style="padding:8px 0; border-top:1px dashed var(--border-gray);">
                  <div>
                    <strong>${st.name}</strong> (${st.status})
                    ${st.link ? `— <a href="${st.link}" target="_blank" style="color:var(--orange-primary);">เปิดดูไฟล์/ลิงก์</a>` : ''}
                  </div>
                  <button class="btn-dark btn-sm" onclick="openReviewStepModal('${s.studentId}', ${idx})">ตรวจงาน / คอมเมนต์</button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  if (user.role === 'admin') {
    const approvedReq = state.advisorRequests.find(r => r.studentId === 'student' && r.status === 'approved');
    const advName = approvedReq ? state.users[approvedReq.advisorId].name : 'ยังไม่เลือก';
    const passedCount = topic.steps.filter(s => s.status === 'ผ่าน').length;

    document.getElementById('adminProgressTable').innerHTML = `
      <thead>
        <tr>
          <th>รหัสนิสิต</th>
          <th>ชื่อ-นามสกุล</th>
          <th>อาจารย์ที่ปรึกษา</th>
          <th>หัวข้อสัมมนา</th>
          <th>ความคืบหน้า</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${topic.studentCode}</td>
          <td>${topic.studentName}</td>
          <td>${advName}</td>
          <td>${topic.topicTh}</td>
          <td><span class="status-badge status-pending">ผ่านแล้ว ${passedCount}/${topic.steps.length} ขั้นตอน</span></td>
        </tr>
      </tbody>
    `;
  }
}

function selectStep(idx) {
  selectedStepIndex = idx;
  renderProgressTab();
}

function saveStudentTopic() {
  state.topics.student.topicTh = document.getElementById('topicTh').value;
  state.topics.student.topicEn = document.getElementById('topicEn').value;
  state.topics.student.abstract = document.getElementById('topicAbstract').value;
  saveState();
  alert('บันทึกหัวข้อสัมมนาและบทคัดย่อเรียบร้อยแล้ว');
}

function submitStepWork(idx) {
  const link = document.getElementById('stepLinkInput').value.trim();
  if (!link) return alert('กรุณาระบุลิงก์หรือชื่อไฟล์ก่อนส่ง');
  state.topics.student.steps[idx].link = link;
  state.topics.student.steps[idx].status = 'รอตรวจ';
  saveState();
  renderProgressTab();
  alert('ส่งงานให้อาจารย์ที่ปรึกษาพิจารณาแล้ว');
}

function openReviewStepModal(studentId, stepIdx) {
  const st = state.topics[studentId].steps[stepIdx];
  openModal(`ตรวจงาน: ${st.name}`, `
    <p class="mb-10"><strong>ไฟล์ที่ส่ง:</strong> ${st.link || 'ไม่มีไฟล์แนบ'}</p>
    <div class="form-group">
      <label>ผลการพิจารณา</label>
      <select id="reviewDecision">
        <option value="ผ่าน">ผ่าน (อนุมัติขั้นตอนนี้)</option>
        <option value="ส่งกลับแก้ไข">ส่งกลับแก้ไข</option>
      </select>
    </div>
    <div class="form-group">
      <label>คอมเมนต์ / ข้อเสนอแนะ</label>
      <textarea id="reviewComment" rows="3">${st.comment}</textarea>
    </div>
    <button class="btn-primary" onclick="saveStepReview('${studentId}', ${stepIdx})">บันทึกผลการตรวจ</button>
  `);
}

function saveStepReview(studentId, stepIdx) {
  state.topics[studentId].steps[stepIdx].status = document.getElementById('reviewDecision').value;
  state.topics[studentId].steps[stepIdx].comment = document.getElementById('reviewComment').value;
  saveState();
  closeModal();
  renderProgressTab();
}

function exportTopicsCSV() {
  const t = state.topics.student;
  const rows = [
    ['รหัสนิสิต', 'ชื่อ-นามสกุล', 'หัวข้อภาษาไทย', 'หัวข้อภาษาอังกฤษ'],
    [t.studentCode, t.studentName, t.topicTh, t.topicEn]
  ];
  downloadCSV(rows, 'seminar_topics_list.csv');
}

// ==================== 5. โมดูล 3: การจัดการสอบและประเมินผล ====================
function renderExamTab() {
  const user = state.users[currentRole];
  document.getElementById('studentExamView').classList.toggle('hidden', user.role !== 'student');
  document.getElementById('advisorExamView').classList.toggle('hidden', user.role !== 'advisor');
  document.getElementById('adminExamView').classList.toggle('hidden', user.role !== 'admin');

  const exam = state.exams.student;
  const adv = state.users[exam.advisorId];
  const comm = state.users[exam.committeeId];

  // แจ้งเตือนสำหรับอาจารย์และกรรมการ
  const notifBox = document.getElementById('examNotifications');
  const badgeDot = document.getElementById('examNotifBadge');
  if (user.role === 'advisor' && exam.notified && (exam.advisorId === user.id || exam.committeeId === user.id)) {
    notifBox.classList.remove('hidden');
    badgeDot.style.display = 'inline';
    notifBox.innerHTML = `🔔 <strong>แจ้งเตือนคิวสอบ:</strong> นิสิต ${exam.studentName} ได้เลือกท่านเป็นกรรมการสอบ ในวันที่ ${exam.dateTime.replace('T', ' ')} น. ณ ${exam.room}`;
  } else {
    notifBox.classList.add('hidden');
    badgeDot.style.display = 'none';
  }

  if (user.role === 'student') {
    document.getElementById('examAdvisorDisplay').value = adv ? adv.name : '-';
    const otherAdvisors = getAdvisorList().filter(a => a.id !== exam.advisorId);
    document.getElementById('examCommitteeSelect').innerHTML = otherAdvisors.map(a =>
      `<option value="${a.id}" ${a.id === exam.committeeId ? 'selected' : ''}>${a.name}</option>`
    ).join('');
    document.getElementById('examDateTime').value = exam.dateTime;
    document.getElementById('examRoom').value = exam.room;

    const evaluatedCount = Object.keys(exam.scores).length;
    document.getElementById('studentExamResultBox').innerHTML = `
      <p><strong>สถานะการประเมิน:</strong> ${evaluatedCount === 2 ? '<span class="status-badge status-approved">ประเมินครบแล้ว</span>' : `<span class="status-badge status-pending">รอผลประเมิน (ประเมินแล้ว ${evaluatedCount}/2 ท่าน)</span>`}</p>
      <p class="subtitle mt-10">คณะกรรมการ: ${adv.name} (ที่ปรึกษา) และ ${comm.name} (กรรมการ)</p>
    `;
  }

  if (user.role === 'advisor') {
    const queueBox = document.getElementById('advisorExamQueue');
    const isMyExam = exam.advisorId === user.id || exam.committeeId === user.id;
    if (!isMyExam) {
      queueBox.innerHTML = '<p class="subtitle">ไม่มีรายการคุมสอบของท่าน</p>';
      return;
    }

    // เช็กเงื่อนไขเวลาสอบ
    const simReached = document.getElementById('simExamTimeReached').checked;
    const examTime = new Date(exam.dateTime);
    const now = new Date();
    const canGrade = simReached || now >= examTime;

    const evaluatedCount = Object.keys(exam.scores).length;
    const alreadyGraded = Boolean(exam.scores[user.id]);

    queueBox.innerHTML = `
      <div style="border:1px solid var(--border-gray); border-radius:8px; padding:16px;">
        <div class="flex-between">
          <div>
            <h4>${exam.studentName}</h4>
            <p class="subtitle">หัวข้อ: ${state.topics.student.topicTh}</p>
            <p class="mt-10">📅 <strong>วัน-เวลาสอบ:</strong> ${exam.dateTime.replace('T', ' ')} น. | 📍 <strong>สถานที่:</strong> ${exam.room}</p>
            <p class="mt-10">สถานะกรรมการ: <span class="status-badge status-pending">ประเมินแล้ว ${evaluatedCount}/2 ท่าน</span></p>
          </div>
          <div>
            ${canGrade
              ? `<button class="btn-primary" onclick="openGradeModal('${exam.studentId}')">${alreadyGraded ? 'แก้ไขคะแนน' : 'กรอกคะแนน'}</button>`
              : `<button class="btn-outline" disabled title="ปุ่มจะเปิดอัตโนมัติเมื่อถึงวัน-เวลาสอบ">🔒 รอถึงเวลาสอบ</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  if (user.role === 'admin') {
    document.getElementById('weightMath').value = state.rubricWeights.math;
    document.getElementById('weightPres').value = state.rubricWeights.pres;
    document.getElementById('weightQa').value = state.rubricWeights.qa;

    const finalScore = calculateTotalScore(exam);
    document.getElementById('adminScoreTable').innerHTML = `
      <thead>
        <tr>
          <th>นิสิต</th>
          <th>หัวข้อสัมมนา</th>
          <th>กรรมการประเมินแล้ว</th>
          <th>คะแนนเฉลี่ยรวม (100%)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${exam.studentName}</td>
          <td>${state.topics.student.topicTh}</td>
          <td>${Object.keys(exam.scores).length} / 2 ท่าน</td>
          <td><strong>${finalScore !== null ? finalScore.toFixed(2) + ' คะแนน' : 'รอคะแนนครบ'}</strong></td>
        </tr>
      </tbody>
    `;
  }
}

function submitExamSchedule() {
  state.exams.student.committeeId = document.getElementById('examCommitteeSelect').value;
  state.exams.student.dateTime = document.getElementById('examDateTime').value;
  state.exams.student.room = document.getElementById('examRoom').value;
  state.exams.student.notified = true;
  saveState();
  renderExamTab();
  alert('บันทึกวันสอบและส่งแจ้งเตือนไปยังอาจารย์ที่ปรึกษาและกรรมการเรียบร้อยแล้ว');
}

function openGradeModal(studentId) {
  const existing = state.exams[studentId].scores[currentRole] || { math: 80, pres: 80, qa: 80, feedback: '' };
  openModal('แบบฟอร์มประเมินผลการสอบสัมมนา', `
    <div class="form-group">
      <label>เนื้อหาทางคณิตศาสตร์ (เต็ม 100 คะแนน - น้ำหนัก ${state.rubricWeights.math}%)</label>
      <input type="number" id="scoreMath" min="0" max="100" value="${existing.math}" />
    </div>
    <div class="form-group">
      <label>การนำเสนอและสไลด์ (เต็ม 100 คะแนน - น้ำหนัก ${state.rubricWeights.pres}%)</label>
      <input type="number" id="scorePres" min="0" max="100" value="${existing.pres}" />
    </div>
    <div class="form-group">
      <label>การตอบคำถาม (เต็ม 100 คะแนน - น้ำหนัก ${state.rubricWeights.qa}%)</label>
      <input type="number" id="scoreQa" min="0" max="100" value="${existing.qa}" />
    </div>
    <div class="form-group">
      <label>ข้อเสนอแนะเพิ่มเติมหลังจบการนำเสนอ</label>
      <textarea id="scoreFeedback" rows="3">${existing.feedback}</textarea>
    </div>
    <button class="btn-primary" onclick="saveExamGrade('${studentId}')">บันทึกคะแนนประเมิน</button>
  `);
}

function saveExamGrade(studentId) {
  state.exams[studentId].scores[currentRole] = {
    math: Number(document.getElementById('scoreMath').value),
    pres: Number(document.getElementById('scorePres').value),
    qa: Number(document.getElementById('scoreQa').value),
    feedback: document.getElementById('scoreFeedback').value
  };
  saveState();
  closeModal();
  renderExamTab();
}

function saveRubricWeights() {
  const math = Number(document.getElementById('weightMath').value);
  const pres = Number(document.getElementById('weightPres').value);
  const qa = Number(document.getElementById('weightQa').value);
  if (math + pres + qa !== 100) {
    return alert('ผลรวมสัดส่วนคะแนนต้องเท่ากับ 100%');
  }
  state.rubricWeights = { math, pres, qa };
  saveState();
  renderExamTab();
  alert('บันทึกเกณฑ์สัดส่วนคะแนนเรียบร้อยแล้ว');
}

function calculateTotalScore(exam) {
  const entries = Object.values(exam.scores);
  if (entries.length === 0) return null;
  const w = state.rubricWeights;
  const totals = entries.map(s => (s.math * w.math + s.pres * w.pres + s.qa * w.qa) / 100);
  return totals.reduce((a, b) => a + b, 0) / totals.length;
}

function exportScoresCSV() {
  const exam = state.exams.student;
  const score = calculateTotalScore(exam);
  const rows = [
    ['ชื่อนิสิต', 'หัวข้อสัมมนา', 'จำนวนกรรมการที่ประเมิน', 'คะแนนรวมเฉลี่ย'],
    [exam.studentName, state.topics.student.topicTh, Object.keys(exam.scores).length, score !== null ? score.toFixed(2) : 'รอผล']
  ];
  downloadCSV(rows, 'seminar_exam_scores.csv');
}

// ==================== 6. โมดูล 4: เอกสารกลาง ====================
function renderDocsTab() {
  const user = state.users[currentRole];
  document.getElementById('manageDocsBox').classList.toggle('hidden', user.role === 'student');

  const keyword = document.getElementById('docSearch').value.toLowerCase();
  const cat = document.getElementById('docFilterCat').value;

  const filtered = state.documents.filter(d => {
    const matchText = d.title.toLowerCase().includes(keyword);
    const matchCat = cat === 'ALL' || d.category === cat;
    return matchText && matchCat;
  });

  document.getElementById('docsList').innerHTML = filtered.map(d => `
    <div style="border:1px solid var(--border-gray); border-radius:8px; padding:14px; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <span class="status-badge status-pending mb-10">${d.category}</span>
        <h4>${d.title}</h4>
        <small class="subtitle">อัปเดตล่าสุด: ${d.updatedAt}</small>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn-primary btn-sm" onclick="alert('กำลังดาวน์โหลดไฟล์: ${d.url}')">ดาวน์โหลด</button>
        ${user.role !== 'student' ? `<button class="btn-danger btn-sm" onclick="deleteDocument('${d.id}')">ลบ</button>` : ''}
      </div>
    </div>
  `).join('');
}

function addDocument() {
  const title = document.getElementById('docTitle').value.trim();
  const category = document.getElementById('docCategory').value;
  const url = document.getElementById('docUrl').value.trim() || 'document.pdf';
  if (!title) return alert('กรุณากรอกชื่อเอกสาร');

  state.documents.unshift({
    id: 'doc_' + Date.now(),
    title,
    category,
    url,
    updatedAt: new Date().toISOString().split('T')[0]
  });
  document.getElementById('docTitle').value = '';
  document.getElementById('docUrl').value = '';
  saveState();
  renderDocsTab();
}

function deleteDocument(id) {
  state.documents = state.documents.filter(d => d.id !== id);
  saveState();
  renderDocsTab();
}

// ==================== 7. โมดูล 5: โปรไฟล์ส่วนตัว ====================
function renderProfileTab() {
  const user = state.users[currentRole];
  document.getElementById('profileImgPreview').src = user.avatar;
  document.getElementById('profName').value = user.name;
  document.getElementById('profCode').value = user.code;
  document.getElementById('profEmail').value = user.email;
  document.getElementById('profPhone').value = user.phone;

  const expBox = document.getElementById('profExpertiseBox');
  if (user.role === 'advisor') {
    expBox.classList.remove('hidden');
    document.getElementById('profExpertise').value = user.expertise || '';
  } else {
    expBox.classList.add('hidden');
  }
}

function previewAvatar(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.users[currentRole].avatar = e.target.result;
    document.getElementById('profileImgPreview').src = e.target.result;
    saveState();
  };
  reader.readAsDataURL(file);
}

function saveProfile() {
  const user = state.users[currentRole];
  user.email = document.getElementById('profEmail').value;
  user.phone = document.getElementById('profPhone').value;
  if (user.role === 'advisor') {
    user.expertise = document.getElementById('profExpertise').value;
  }
  saveState();
  renderAll();
  alert('บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว');
}

// ==================== 8. โมดูล 6: ประกาศและกำหนดการ ====================
function renderNewsTab() {
  const user = state.users[currentRole];
  document.getElementById('adminNewsBox').classList.toggle('hidden', user.role !== 'admin');

  // เรียงปักหมุดไว้บนสุด
  const sortedNews = [...state.announcements].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  document.getElementById('announcementList').innerHTML = sortedNews.map(n => `
    <div class="news-item ${n.pinned ? 'pinned' : ''}">
      <div class="flex-between">
        <strong>${n.pinned ? '📌 ' : ''}${n.title}</strong>
        ${user.role === 'admin' ? `<button class="btn-outline btn-sm" onclick="deleteAnnouncement('${n.id}')">ลบ</button>` : ''}
      </div>
      <p class="mt-10">${n.content}</p>
      <small class="subtitle">ประกาศเมื่อ: ${n.date}</small>
    </div>
  `).join('');

  // ปฏิทินกำหนดการ (ไฮไลต์หากใกล้ถึงกำหนดภายใน 7 วัน)
  const today = new Date();
  document.getElementById('timelineList').innerHTML = state.timeline.map(t => {
    const diffDays = Math.ceil((new Date(t.date) - today) / (1000 * 60 * 60 * 24));
    const isUrgent = diffDays >= 0 && diffDays <= 7;
    return `
      <div class="timeline-item ${isUrgent ? 'timeline-urgent' : ''}">
        <span>${isUrgent ? '⏰ ' : '📅 '}${t.title}</span>
        <span>${t.date} ${isUrgent ? `(อีก ${diffDays} วัน)` : ''}</span>
      </div>
    `;
  }).join('');

  // ตารางคิวนำเสนอสัมมนา
  const exam = state.exams.student;
  document.getElementById('presentationScheduleTable').innerHTML = `
    <thead>
      <tr>
        <th>วัน-เวลา</th>
        <th>ห้องสอบ / ลิงก์</th>
        <th>ผู้นำเสนอ</th>
        <th>หัวข้อสัมมนา</th>
        <th>คณะกรรมการ</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>${exam.dateTime.replace('T', ' ')} น.</td>
        <td>${exam.room}</td>
        <td>${exam.studentName}</td>
        <td>${state.topics.student.topicTh}</td>
        <td>${state.users[exam.advisorId].name}, ${state.users[exam.committeeId].name}</td>
      </tr>
    </tbody>
  `;
}

function addAnnouncement() {
  const title = document.getElementById('newsTitle').value.trim();
  const content = document.getElementById('newsContent').value.trim();
  const pinned = document.getElementById('newsPinned').checked;
  if (!title) return alert('กรุณากรอกหัวข้อประกาศ');

  state.announcements.unshift({
    id: 'news_' + Date.now(),
    title,
    content,
    pinned,
    date: new Date().toISOString().split('T')[0]
  });
  document.getElementById('newsTitle').value = '';
  document.getElementById('newsContent').value = '';
  saveState();
  renderNewsTab();
}

function deleteAnnouncement(id) {
  state.announcements = state.announcements.filter(n => n.id !== id);
  saveState();
  renderNewsTab();
}

function addTimelineItem() {
  const title = document.getElementById('schedTitle').value.trim();
  const date = document.getElementById('schedDate').value;
  if (!title || !date) return alert('กรุณากรอกชื่อกำหนดการและวันที่');

  state.timeline.push({ id: 'tl_' + Date.now(), title, date });
  state.timeline.sort((a, b) => a.date.localeCompare(b.date));
  document.getElementById('schedTitle').value = '';
  saveState();
  renderNewsTab();
}

// ==================== 9. ฟังก์ชันเสริม (Modal & CSV Export) ====================
function openModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalBackdrop').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

function downloadCSV(rows, filename) {
  const csvContent = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// เริ่มต้นทำงานเมื่อโหลดหน้าเว็บ
renderAll();