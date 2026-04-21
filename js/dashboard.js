// js/dashboard.js

document.getElementById('topbarDate').textContent =
  new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

function renderDashboard() {
  const patients = getAllPatients();

  document.getElementById('totalPatients').textContent = patients.length;

  const today = new Date().toLocaleDateString('en-IN');
  document.getElementById('todayPatients').textContent =
    patients.filter(p => p.date === today).length;

  document.getElementById('criticalCount').textContent =
    patients.filter(p => p.status === 'Critical').length;

  document.getElementById('stableCount').textContent =
    patients.filter(p => p.status === 'Stable').length;

  const tbody = document.getElementById('dashboardTableBody');
  if (patients.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-row">No patients registered yet. <a href="register.html">Add one →</a></td></tr>`;
    return;
  }

  const recent = patients.slice(0, 8);
  tbody.innerHTML = recent.map(p => `
    <tr>
      <td style="color:var(--text-muted);font-size:12px">${p.id}</td>
      <td style="font-weight:500">${p.fullName}</td>
      <td>${p.age}</td>
      <td>${p.gender}</td>
      <td><span style="color:var(--primary);font-weight:600">${p.bloodGroup}</span></td>
      <td>${getStatusBadge(p.status)}</td>
      <td style="color:var(--text-muted)">${p.date}</td>
    </tr>
  `).join('');
}

renderDashboard();
