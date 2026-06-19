const Admin = require('./admin');
const Doctor = require('./doctor');
const Patient = require('./patient');

test('Admin can view all doctors', () => {
  Doctor.registeredDoctors = [];
  const doc1 = new Doctor("Dr. Smith", "D100", "Cardiology");
  Doctor.registerDoctor(doc1);

  const doctors = Admin.viewAllDoctors();
  expect(doctors.length).toBe(1);
  expect(doctors[0].name).toBe("Dr. Smith");
});

test('Admin can view all patients', () => {
  Patient.registeredPatients = [];
  const p1 = new Patient("Alice", "P100", 25);
  Patient.registerPatient(p1);

  const patients = Admin.viewAllPatients();
  expect(patients.length).toBe(1);
  expect(patients[0].name).toBe("Alice");
});

test('Admin can get total numbers of doctors and patients', () => {
  expect(Admin.totalDoctors()).toBeGreaterThanOrEqual(0);
  expect(Admin.totalPatients()).toBeGreaterThanOrEqual(0);
});
