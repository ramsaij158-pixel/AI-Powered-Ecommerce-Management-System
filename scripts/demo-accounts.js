import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import {User} from '../src/models.js';
if(process.env.NODE_ENV==='production')throw Error('Demo account generator is local-only.');
const file='.data/demo-credentials.json';
try{await fs.access(file);console.log('Existing credentials retained in '+file);process.exit(0);}catch{}
await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27025/atelier?replicaSet=atelier');
const credentials={};
for(const role of ['admin','customer']){const password=crypto.randomBytes(18).toString('base64url');const email=`${role}-${crypto.randomBytes(3).toString('hex')}@atelier.example`;await User.create({name:role==='admin'?'Demo Administrator':'Demo Customer',email,password:await bcrypt.hash(password,12),role});credentials[role]={email,password};}
await fs.mkdir('.data',{recursive:true});await fs.writeFile(file,JSON.stringify(credentials,null,2)+'\n',{mode:0o600});await mongoose.disconnect();console.log('Generated local demo accounts. Credentials saved privately in '+file+' (not printed or committed).');
