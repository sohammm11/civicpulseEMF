import axios from 'axios';

const testLogin = async () => {
    try {
        console.log('Testing login...');
        const res = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'patient@demo.com',
            password: 'CivicPulse#2026'
        });
        console.log('Login success:', !!res.data.token);

        const token = res.data.token;
        console.log('Testing /me...');
        const resMe = await axios.get('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Me success:', resMe.data.user.email);
    } catch (err) {
        console.error('Error:', err.response?.data || err.message);
    }
};

testLogin();
