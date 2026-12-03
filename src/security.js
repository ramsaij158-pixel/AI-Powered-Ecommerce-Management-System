import jwt from 'jsonwebtoken';
import {User} from './models.js';
export const fail=(status,message)=>Object.assign(new Error(message),{status});
export async function auth(req,res,next){
 try { const token=req.cookies.session; if(!token)throw Error(); const payload=jwt.verify(token,process.env.JWT_SECRET,{algorithms:['HS256']}); req.user=await User.findById(payload.sub); if(!req.user?.active)throw Error(); next(); }catch{next(fail(401,'Please sign in to continue.'));}
}
export function admin(req,res,next){if(req.user.role!=='admin')return next(fail(403,'Administrator access required.'));next();}
export function session(res,user){res.cookie('session',jwt.sign({sub:String(user._id)},process.env.JWT_SECRET,{expiresIn:'8h',algorithm:'HS256'}),{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',maxAge:28800000,path:'/'});}
export function originGuard(req,res,next){
 if(!['GET','HEAD','OPTIONS'].includes(req.method)){
 const origin=req.get('origin'); const expected=process.env.SITE_URL||`http://localhost:${process.env.PORT||3005}`;
 if((origin&&origin!==new URL(expected).origin)||req.get('sec-fetch-site')==='cross-site')return next(fail(403,'Request origin rejected.'));
 if(!req.is('application/json')&&!req.is('multipart/form-data'))return next(fail(415,'Use JSON or multipart form data.'));
 } next();
}
