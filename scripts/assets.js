import fs from 'node:fs/promises';
const assets={hero:'photo-1441986300917-64674bd600d8',editorial:'photo-1445205170230-053b83016050',detail:'photo-1598033129183-c4f50c736f10'};
for(const [name,id]of Object.entries(assets)){const r=await fetch(`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`);if(!r.ok)throw Error(id+': '+r.status);await fs.writeFile(`public/assets/${name}.jpg`,Buffer.from(await r.arrayBuffer()));}
console.log('Editorial images saved locally.');
