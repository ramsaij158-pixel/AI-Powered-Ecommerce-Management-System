import 'dotenv/config';
import mongoose from 'mongoose';
import {seed} from '../src/seed.js';
if(!process.env.MONGODB_URI)throw Error('Set MONGODB_URI before seeding.');
await mongoose.connect(process.env.MONGODB_URI);await seed();await mongoose.disconnect();console.log('Catalog seeded (existing products preserved).');
