// js/register.js

function registerPatient() {
  // Collect fields
  const fullName    = document.getElementById('fullName').value.trim();
  const age         = document.getElementById('age').value.trim();
  const gender      = document.getElementById('gender').value;
  const bloodGroup  = document.getElementById('bloodGroup').value;
  const dob         = document.getElementById('dob').value;
  const phone       = document.getElementById('phone').value.trim();
  const address     = document.getElementById('address').value.trim();
  const condition   = document.getElementById('condition').value.trim();
  const status      = document.getElementById('status').value;
  const allergies   = document.getElementById('allergies').value.trim();
  const emergencyName  = document.getElementById('emergencyName').value.trim();
  const emergencyPhone = document.getElementById('emergencyPhone').value.trim();
  const doctor      = document.getElementById('doctor').value.trim();
  const notes       = document.getElementById('notes').value.trim();

  // Validate required
  const required = { fullName, age, gender, bloodGroup, phone, condition, status };
  let valid = true;

  ['fullName','age','gender','bloodGroup','phone','condition','status'].forEach(id => {
    const el = document.getElementById(id);
    if (!document.getElementById(id).value.trim()) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });

  if (!valid) {
    alert('Please fill in all required fields (marked with *).');
    return;
  }

  const patient = {
    fullName, age, gender, bloodGroup, dob, phone, address,
    condition, status, allergies, emergencyName, emergencyPhone, doctor, notes
  };

  addPatient(patient);

  document.getElementById('successMsg').classList.remove('hidden');
  resetForm();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  ['fullName','age','gender','bloodGroup','dob','phone','address',
   'condition','status','allergies','emergencyName','emergencyPhone','doctor','notes']
    .forEach(id => {
      const el = document.getElementById(id);
      el.value = '';
      el.classList.remove('error');
    });
}
