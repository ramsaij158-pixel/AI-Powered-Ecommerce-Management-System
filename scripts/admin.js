import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {User} from '../src/models.js';
import {register} from '../src/validation.js';
const data=register.parse({name:process.env.ADMIN_NAME||'Store administrator',email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD});
await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27025/atelier?replicaSet=atelier');
if(await User.exists({email:data.email}))throw Error('Email already exists; no existing account was modified.');
await User.create({...data,password:await bcrypt.hash(data.password,12),role:'admin'});await mongoose.disconnect();console.log('Administrator created. Remove ADMIN_PASSWORD from your environment.');
