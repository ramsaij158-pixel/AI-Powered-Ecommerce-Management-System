import {Category,Product} from './models.js';
const photo=(id)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
export async function seed(){
 if(await Product.countDocuments()) return;
 const cats={}; for(const name of ['Shirts','Essentials','Outerwear','Accessories']) cats[name]=await Category.findOneAndUpdate({name},{name},{upsert:true,returnDocument:'after'});
 const rows=[
 ['The Linen Shirt','Shirts',249900,24,'photo-1598033129183-c4f50c736f10','Airy linen with a relaxed silhouette. A warm-weather staple, finished with natural buttons.'],
 ['Everyday Oxford','Shirts',219900,30,'photo-1596755094514-f87e34085b2c','A crisp cotton Oxford with an easy fit. From your first meeting to your last coffee.'],
 ['Essential Cotton Tee','Essentials',99900,60,'photo-1521572163474-6864f9cf17ab','Soft, breathable cotton. A considered everyday essential with a substantial feel.'],
 ['The Weekend Knit','Essentials',289900,16,'photo-1434389677669-e08b4cac3105','A tactile knit layer with a relaxed drape and carefully finished cuffs.'],
 ['City Denim Jacket','Outerwear',399900,12,'photo-1543076447-215ad9ba6923','A timeless denim layer designed for everyday movement and years of wear.'],
 ['Classic Leather Tote','Accessories',349900,18,'photo-1584917865442-de89df76afd3','A roomy everyday carry with clean lines, sturdy handles and an interior pocket.'],
 ['The Tailored Blazer','Outerwear',549900,8,'photo-1591047139829-d91aecb6caea','Relaxed tailoring for a modern wardrobe. Light structure, effortless polish.'],
 ['Canvas Low Tops','Accessories',229900,25,'photo-1525966222134-fcfa99b8ae77','An easygoing canvas sneaker with a cushioned footbed and durable rubber sole.'],
 ['Relaxed Denim','Essentials',299900,32,'photo-1542272604-787c3835535d','Comfortable straight-leg denim with a lived-in finish and everyday versatility.'],
 ['Studio Sunglasses','Accessories',149900,40,'photo-1511499767150-a48a237f0083','A classic frame with a lightweight feel. The finishing touch for sunny days.'],
 ['The Field Jacket','Outerwear',449900,5,'photo-1551028719-00167b16eac5','A practical outer layer with generous pockets and a timeless utility silhouette.'],
 ['Signature Overshirt','Shirts',329900,20,'photo-1602810318383-e386cc2a3ccf','The perfect in-between layer. Wear open over a tee or buttoned for a clean finish.']];
 await Product.insertMany(rows.map(([name,category,price,stock,id,description],i)=>({name,category:cats[category]._id,price,stock,image:photo(id),description,featured:i<8,discount:i<4?10:0,discountActive:i<4,sizes:category==='Accessories'?['One size']:['S','M','L','XL']})));
}
