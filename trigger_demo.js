const API_URL = 'http://localhost:5000/api';

async function runDemo() {
    try {
        console.log('1. Logging in as Hospital Admin...');
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'hospital@demo.com',
                password: 'CivicPulse#2026'
            })
        });

        if (!loginRes.ok) throw new Error('Login failed: ' + loginRes.statusText);
        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log('   Login successful. Token acquired.');

        console.log('2. Triggering "Cardiac SOS" Simulation...');
        const triggerRes = await fetch(`${API_URL}/incidents/demo-trigger`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                patientName: "John Doe (Demo-Auto)",
                incidentType: "cardiac_arrest",
                location: { lat: 40.7150, lng: -74.0090 },
                severityScore: 92,
                alertMessage: 'CRITICAL: ARRHYTHMIA - AGENT TRIGGERED',
                vitalsHistory: [
                    { heartRate: 60, spo2: 98, timestamp: new Date(Date.now() - 10000) },
                    { heartRate: 155, spo2: 85, timestamp: new Date() }
                ]
            })
        });

        if (!triggerRes.ok) throw new Error('Trigger failed: ' + triggerRes.statusText);
        const triggerData = await triggerRes.json();

        console.log('✅ Demo Triggered Successfully!');
        console.log('   Incident ID:', triggerData.incident._id);
        console.log('   Patient:', triggerData.incident.patientName);
        console.log('   Go to the Dashboard to see the alert!');

    } catch (error) {
        console.error('❌ Demo Failed:', error);
    }
}

runDemo();
