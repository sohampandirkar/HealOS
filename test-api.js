const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

// Test data
const testDoctor = {
  email: 'doctor@healos.com',
  password: 'password123',
  firstName: 'Dr. John',
  lastName: 'Smith',
  role: 'doctor',
  phone: '+1234567890'
};

const testPatient = {
  email: 'patient@healos.com',
  password: 'password123',
  firstName: 'Jane',
  lastName: 'Doe',
  role: 'patient',
  phone: '+1234567891'
};

async function testAPI() {
  console.log('🧪 Testing HealOS API...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health Check:', healthResponse.data);

    // Test 2: Register Doctor
    console.log('\n2. Testing Doctor Registration...');
    const doctorResponse = await axios.post(`${API_BASE_URL}/auth/register`, testDoctor);
    console.log('✅ Doctor Registered:', doctorResponse.data.message);
    const doctorToken = doctorResponse.data.token;

    // Test 3: Register Patient
    console.log('\n3. Testing Patient Registration...');
    const patientResponse = await axios.post(`${API_BASE_URL}/auth/register`, testPatient);
    console.log('✅ Patient Registered:', patientResponse.data.message);
    const patientToken = patientResponse.data.token;

    // Test 4: Get All Doctors (Public)
    console.log('\n4. Testing Get All Doctors...');
    const doctorsResponse = await axios.get(`${API_BASE_URL}/doctors`);
    console.log('✅ Doctors Retrieved:', doctorsResponse.data.length, 'doctors found');

    // Test 5: Update Doctor Profile
    console.log('\n5. Testing Doctor Profile Update...');
    const profileUpdateResponse = await axios.put(`${API_BASE_URL}/doctors/profile`, {
      qualifications: ['MBBS', 'MD Cardiology'],
      bio: 'Experienced cardiologist with 10+ years of practice',
      specialization: 'Cardiology',
      experience: 10,
      accentColor: '#3B82F6',
      consultationFee: 150
    }, {
      headers: { Authorization: `Bearer ${doctorToken}` }
    });
    console.log('✅ Doctor Profile Updated:', profileUpdateResponse.data.message);

    // Test 6: Get Doctor Profile
    console.log('\n6. Testing Get Doctor Profile...');
    const doctorProfileResponse = await axios.get(`${API_BASE_URL}/doctors/${doctorResponse.data.user.id}`);
    console.log('✅ Doctor Profile Retrieved:', doctorProfileResponse.data.firstName, doctorProfileResponse.data.lastName);

    console.log('\n🎉 All tests passed successfully!');
    console.log('\n📋 Test Summary:');
    console.log('- Health check: ✅');
    console.log('- Doctor registration: ✅');
    console.log('- Patient registration: ✅');
    console.log('- Get doctors: ✅');
    console.log('- Update doctor profile: ✅');
    console.log('- Get doctor profile: ✅');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI }; 