const Doctor = require('./doctor');
const Patient = require('./patient');

class Admin {
  static viewAllDoctors() {
    return Doctor.viewAllDoctors();
  }

  static viewAllPatients() {
    return Patient.viewAllPatients();
  }

  static totalDoctors() {
    return Doctor.viewAllDoctors().length;
  }

  static totalPatients() {
    return Patient.viewAllPatients().length;
  }
}

module.exports = Admin;
