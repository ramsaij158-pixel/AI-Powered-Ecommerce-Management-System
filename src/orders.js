import mongoose from 'mongoose';
import crypto from 'node:crypto';
import {Cart,Product,Order,Payment,priceOf} from './models.js';
import {fail} from './security.js';
export const razorEnabled=()=>/^rzp_test_/.test(process.env.RAZORPAY_KEY_ID||'')&&!!process.env.RAZORPAY_KEY_SECRET;
export async function razor(path,body){
 const response=await fetch('https://api.razorpay.com/v1/'+path,{method:body?'POST':'GET',headers:{Authorization:'Basic '+Buffer.from(process.env.RAZORPAY_KEY_ID+':'+process.env.RAZORPAY_KEY_SECRET).toString('base64'),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw fail(502,'Payment provider is unavailable. Retry from your order history.');return response.json();
}
export async function createOrder(user,data){
 let result; try{await mongoose.connection.transaction(async session=>{
 const existing=await Order.findOne({user:user._id,idempotencyKey:data.idempotencyKey}).session(session);if(existing){result=existing;return;}
 const cart=await Cart.findOne({user:user._id}).session(session);if(!cart?.items.length)throw fail(400,'Your bag is empty.');
 let subtotal=0,total=0;const items=[];
 for(const item of cart.items){
 const p=await Product.findOne({_id:item.product,active:true}).session(session);
 if(!p||!p.sizes.includes(item.size))throw fail(409,'A product or size is no longer available.');
 const reserved=await Product.updateOne({_id:p._id,stock:{$gte:item.quantity}},{$inc:{stock:-item.quantity}},{session});
 if(!reserved.modifiedCount)throw fail(409,`${p.name} has insufficient stock.`);
 subtotal+=p.price*item.quantity;total+=priceOf(p)*item.quantity;
 items.push({product:p._id,name:p.name,price:priceOf(p),quantity:item.quantity,size:item.size,image:p.image});
 }
 const shipping=total>=299900?0:9900;
 const [order]=await Order.create([{user:user._id,idempotencyKey:data.idempotencyKey,items,subtotal,discount:subtotal-total,shipping,total:total+shipping,address:data.address,method:data.method,paymentStatus:data.method.startsWith('simulated')?'simulated':'pending'}],{session});
 await Payment.create([{order:order._id,user:user._id,method:data.method,amount:order.total,status:order.paymentStatus}],{session});
 cart.items=[];await cart.save({session});result=order;
 });}catch(e){if(e.code===11000){result=await Order.findOne({user:user._id,idempotencyKey:data.idempotencyKey});if(result)return result;}throw e;}return result;
}
export async function cancelOrder(orderId){
 await mongoose.connection.transaction(async session=>{
 const order=await Order.findById(orderId).session(session);if(!order)throw fail(404,'Order not found.');if(order.status==='cancelled')return;
 if(['shipped','delivered'].includes(order.status)||order.paymentStatus==='paid')throw fail(409,'Shipped, delivered or provider-paid orders require a separate return/refund process.');
 for(const item of order.items)await Product.updateOne({_id:item.product},{$inc:{stock:item.quantity}},{session});
 order.status='cancelled';await order.save({session});await Payment.updateOne({order:order._id},{$set:{status:order.paymentStatus==='simulated'?'voided':'cancelled'}},{session});
 });
}
export async function verifyPayment(order,data){
 if(!order.razorpayOrderId||data.razorpay_order_id!==order.razorpayOrderId)throw fail(400,'Payment order mismatch.');
 const signature=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(order.razorpayOrderId+'|'+data.razorpay_payment_id).digest('hex');
 if(!/^[a-f0-9]{64}$/.test(data.razorpay_signature||'')||!crypto.timingSafeEqual(Buffer.from(signature),Buffer.from(data.razorpay_signature)))throw fail(400,'Invalid payment signature.');
 const payment=await razor('payments/'+encodeURIComponent(data.razorpay_payment_id));
 if(payment.status!=='captured'||payment.amount!==order.total||payment.currency!=='INR'||payment.order_id!==order.razorpayOrderId)throw fail(409,'Payment is not captured for the expected amount. Retry verification shortly.');
 await mongoose.connection.transaction(async session=>{
 const current=await Order.findById(order._id).session(session);if(current.status==='cancelled')throw fail(409,'Order cancelled. Contact support for provider reconciliation.');
 current.paymentStatus='paid';await current.save({session});await Payment.updateOne({order:current._id},{$set:{status:'paid',providerId:data.razorpay_payment_id}},{session});
 });
}
