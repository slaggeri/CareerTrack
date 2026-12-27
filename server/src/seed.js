import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Application from './models/Application.js';

const samples = [
  { company: 'Frigga Cloud', role: 'Software Developer Intern', location: 'Remote', jobType: 'Internship', status: 'Applied', appliedDate: new Date(), notes: 'MERN stack practical assessment.' },
  { company: 'Northstar Analytics', role: 'Junior Data Analyst', location: 'Hyderabad', jobType: 'Full-time', status: 'Shortlisted', appliedDate: new Date(Date.now() - 86400000 * 3) },
  { company: 'PixelForge', role: 'Frontend Developer Intern', location: 'Bengaluru', jobType: 'Internship', status: 'Interview', appliedDate: new Date(Date.now() - 86400000 * 7), interviewDate: new Date(Date.now() + 86400000 * 2) },
  { company: 'CloudSpring', role: 'Graduate Engineer Trainee', location: 'Pune', jobType: 'Full-time', status: 'Offered', appliedDate: new Date(Date.now() - 86400000 * 12) }
];

try {
  await connectDB();
  await Application.insertMany(samples);
  console.log(`Inserted ${samples.length} sample applications.`);
} catch (error) {
  console.error('Seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
