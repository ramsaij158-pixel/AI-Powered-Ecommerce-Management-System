import {z} from 'zod';
export const id=z.string().regex(/^[a-f\d]{24}$/i);
export const email=z.email().max(254).transform(v=>v.toLowerCase().trim());
export const register=z.object({name:z.string().trim().min(2).max(80),email,password:z.string().min(10).max(72)});
export const login=z.object({email,password:z.string().min(1).max(72)});
export const product=z.object({name:z.string().trim().min(2).max(120),description:z.string().trim().min(10).max(3000),category:id,price:z.number().int().min(100).max(100000000),stock:z.number().int().min(0).max(100000),discount:z.number().int().min(0).max(80).default(0),discountActive:z.boolean().default(false),image:z.string().max(1000).refine(v=>/^\/uploads\/[a-f0-9-]+\.webp$/.test(v)||/^https:\/\//.test(v),'Use an HTTPS image or an uploaded image'),active:z.boolean().default(true),featured:z.boolean().default(false),sizes:z.array(z.string().min(1).max(20)).min(1).max(12).default(['S','M','L','XL'])});
export const checkout=z.object({idempotencyKey:z.string().uuid(),method:z.enum(['cod','simulated','simulated_upi','simulated_card','razorpay']),simulateFailure:z.boolean().default(false),address:z.object({name:z.string().trim().min(2).max(80),line:z.string().trim().min(5).max(250),city:z.string().trim().min(2).max(80),postal:z.string().regex(/^\d{6}$/),phone:z.string().regex(/^[6-9]\d{9}$/)})});
export {z};
