import 'dotenv/config';
import {MongoMemoryReplSet} from 'mongodb-memory-server';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import mongoose from 'mongoose';
import {seed} from '../src/seed.js';
await fs.mkdir('.data/db',{recursive:true});
let mongo;
if(!process.env.JWT_SECRET){try{process.env.JWT_SECRET=await fs.readFile('.data/jwt-secret','utf8');}catch{process.env.JWT_SECRET=crypto.randomBytes(48).toString('hex');await fs.writeFile('.data/jwt-secret',process.env.JWT_SECRET,{mode:0o600});}}
if(!process.env.MONGODB_URI){mongo=await MongoMemoryReplSet.create({instanceOpts:[{dbPath:process.cwd()+'/.data/db',port:27025}],replSet:{count:1,storageEngine:'wiredTiger',name:'atelier'}});process.env.MONGODB_URI=mongo.getUri('atelier');console.log('Local MongoDB: persistent data in .data/db');}
await mongoose.connect(process.env.MONGODB_URI);await seed();await mongoose.disconnect();
await import('../src/server.js');
