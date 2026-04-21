// js/records.js

let allPatients = [];

function renderTable(patients) {
  const tbody = document.getElementById('recordsTableBody');
  if (patients.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" class="empty-row">No patients found. <a href="register.html">Register one →</a></td></tr>`;
    return;
  }
  tbody.innerHTML = patients.map(p => `
    <tr>
      <td style="color:var(--text-muted);font-size:12px">${p.id}</td>
      <td style="font-weight:500">${p.fullName}</td>
      <td>${p.age}</td>
      <td>${p.gender}</td>
      <td><span style="color:var(--primary);font-weight:600">${p.bloodGroup}</span></td>
      <td>${p.condition}</td>
      <td style="color:var(--text-muted)">${p.doctor || '—'}</td>
      <td>${getStatusBadge(p.status)}</td>
      <td style="color:var(--text-muted)">${p.date}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn-view" onclick="viewPatient('${p.id}')">View</button>
          <button class="btn-danger" onclick="removePatient('${p.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterPatients() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const statusF = document.getElementById('statusFilter').value;

  const filtered = allPatients.filter(p => {
    const matchQ = !q || [p.fullName, p.condition, p.bloodGroup, p.id, p.doctor]
      .some(v => v && v.toLowerCase().includes(q));
    const matchS = !statusF || p.status === statusF;
    return matchQ && matchS;
  });
  renderTable(filtered);
}

function removePatient(id) {
  if (!confirm('Are you sure you want to delete this patient record?')) return;
  deletePatient(id);
  allPatients = getAllPatients();
  filterPatients();
}

function viewPatient(id) {
  const p = allPatients.find(p => p.id === id);
  if (!p) return;

  document.getElementById('modalContent').innerHTML = `
    <div class="detail-item"><span class="detail-label">Patient ID</span><span class="detail-value">${p.id}</span></div>
    <div class="detail-item"><span class="detail-label">Full Name</span><span class="detail-value">${p.fullName}</span></div>
    <div class="detail-item"><span class="detail-label">Age</span><span class="detail-value">${p.age}</span></div>
    <div class="detail-item"><span class="detail-label">Gender</span><span class="detail-value">${p.gender}</span></div>
    <div class="detail-item"><span class="detail-label">Blood Group</span><span class="detail-value" style="color:var(--primary);font-weight:600">${p.bloodGroup}</span></div>
    <div class="detail-item"><span class="detail-label">Date of Birth</span><span class="detail-value">${p.dob || '—'}</span></div>
    <div class="detail-item"><span class="detail-label">Phone</span><span class="detail-value">${p.phone}</span></div>
    <div class="detail-item"><span class="detail-label">Doctor</span><span class="detail-value">${p.doctor || '—'}</span></div>
    <div class="detail-item"><span class="detail-label">Condition</span><span class="detail-value">${p.condition}</span></div>
    <div class="detail-item"><span class="detail-label">Status</span><span class="detail-value">${getStatusBadge(p.status)}</span></div>
    <div class="detail-item"><span class="detail-label">Allergies</span><span class="detail-value">${p.allergies || 'None'}</span></div>
    <div class="detail-item"><span class="detail-label">Registered</span><span class="detail-value">${p.date}</span></div>
    <div class="detail-item detail-full"><span class="detail-label">Address</span><span class="detail-value">${p.address || '—'}</span></div>
    <div class="detail-item detail-full"><span class="detail-label">Emergency Contact</span><span class="detail-value">${p.emergencyName || '—'} ${p.emergencyPhone ? '· ' + p.emergencyPhone : ''}</span></div>
    <div class="detail-item detail-full"><span class="detail-label">Notes</span><span class="detail-value">${p.notes || '—'}</span></div>
  `;
  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
}

// Init
allPatients = getAllPatients();
renderTable(allPatients);
