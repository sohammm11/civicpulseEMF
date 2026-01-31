/**
 * Seed Data Script - CivicPulse EMS
 * Creates demo data for testing
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Ambulance from './models/Ambulance.js';
import Hospital from './models/Hospital.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/civicpulse-ems');
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Ambulance.deleteMany({});
        await Hospital.deleteMany({});

        // Create Hospitals
        const hospitals = await Hospital.create([
            {
                name: 'Apollo Emergency Hospital',
                code: 'APL001',
                phone: '9876543210',
                address: { street: 'Main Trauma Way', city: 'Bangalore', state: 'Karnataka', pincode: '560001' },
                location: { type: 'Point', coordinates: [77.6200, 12.9350] },
                emergencyCapacity: { totalBeds: 50, availableBeds: 15, totalIcuBeds: 10, availableIcuBeds: 3 },
                specializations: ['trauma_center', 'cardiac_care', 'stroke_center'],
                tier: 'tier1',
                operationalStatus: 'active'
            },
            {
                name: 'Fortis Healthcare',
                code: 'FRT001',
                phone: '9876543211',
                address: { street: 'Healthcare Ave', city: 'Bangalore', state: 'Karnataka', pincode: '560076' },
                location: { type: 'Point', coordinates: [77.5800, 12.9700] },
                emergencyCapacity: { totalBeds: 40, availableBeds: 12, totalIcuBeds: 8, availableIcuBeds: 2 },
                specializations: ['cardiac_care', 'general_emergency'],
                tier: 'tier1',
                operationalStatus: 'active'
            }
        ]);
        console.log('Created hospitals');

        // Create Users
        const patient = await User.create({
            name: 'Demo Patient',
            email: 'patient@demo.com',
            phone: '9000000001',
            password: 'CivicPulse#2026',
            role: 'patient',
            patientProfile: { age: 35, bloodGroup: 'O+' }
        });

        const driver = await User.create({
            name: 'Raj Kumar',
            email: 'driver@demo.com',
            phone: '9000000002',
            password: 'CivicPulse#2026',
            role: 'driver',
            driverProfile: { licenseNumber: 'KA01DL2024', vehicleNumber: 'KA01AM1234' }
        });

        const hospitalAdmin = await User.create({
            name: 'Dr. Priya Sharma',
            email: 'hospital@demo.com',
            phone: '9000000003',
            password: 'CivicPulse#2026',
            role: 'hospital_admin',
            hospitalProfile: { hospitalId: hospitals[0]._id, department: 'Emergency' }
        });
        console.log('Created users');

        // Create Ambulance
        const ambulance = await Ambulance.create({
            vehicleNumber: 'KA01AM1234',
            driverId: driver._id,
            status: 'available',
            currentLocation: { type: 'Point', coordinates: [77.5946, 12.9716] },
            capabilities: { hasDefibrillator: true, hasOxygen: true, vehicleType: 'advanced_life_support' }
        });

        driver.driverProfile.assignedAmbulanceId = ambulance._id;
        await driver.save();
        console.log('Created ambulance');

        console.log('\n✅ Seed data created successfully!\n');
        console.log('Demo Credentials:');
        console.log('Patient:  patient@demo.com / CivicPulse#2026');
        console.log('Driver:   driver@demo.com / CivicPulse#2026');
        console.log('Hospital: hospital@demo.com / CivicPulse#2026');

        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
};

seedData();
