// js/data.js — shared localStorage helpers

const DATA_KEY = 'medicore_patients';

function getAllPatients() {
  const raw = localStorage.getItem(DATA_KEY);
  return raw ? JSON.parse(raw) : [];
}

function savePatients(patients) {
  localStorage.setItem(DATA_KEY, JSON.stringify(patients));
}

function addPatient(patient) {
  const patients = getAllPatients();
  patient.id = 'MC' + String(Date.now()).slice(-5);
  patient.date = new Date().toLocaleDateString('en-IN');
  patients.unshift(patient);
  savePatients(patients);
  return patient;
}

function deletePatient(id) {
  const patients = getAllPatients().filter(p => p.id !== id);
  savePatients(patients);
}

function getStatusBadge(status) {
  const map = {
    'Stable': 'badge-stable',
    'Critical': 'badge-critical',
    'Under Observation': 'badge-observation',
    'Discharged': 'badge-discharged',
  };
  const cls = map[status] || 'badge-stable';
  return `<span class="badge ${cls}">${status}</span>`;
}
