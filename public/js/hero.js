import * as THREE from '/vendor/three/three.module.js';
export function mountHero(host){
 if(!host)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // A decorative, original geometric shopping bag; never used as a product model.
 let renderer;try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch{host.hidden=true;return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.append(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.1,30);camera.position.set(0,.5,5.5);
 const bag=new THREE.Group();scene.add(bag);const material=new THREE.MeshStandardMaterial({color:0x254d3c,roughness:.7,metalness:.05});
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.55,.48),material);bag.add(body);
 const handleMaterial=new THREE.MeshStandardMaterial({color:0xe2dbbd,roughness:.8});
 for(const z of [-.22,.22]){const handle=new THREE.Mesh(new THREE.TorusGeometry(.37,.035,8,40,Math.PI),handleMaterial);handle.position.set(0,.76,z);bag.add(handle);}
 const tag=new THREE.Mesh(new THREE.PlaneGeometry(.64,.42),new THREE.MeshStandardMaterial({color:0xf4f0df,roughness:.8}));tag.position.set(0,.05,.245);bag.add(tag);
 const letterCanvas=document.createElement('canvas');letterCanvas.width=128;letterCanvas.height=128;const ctx=letterCanvas.getContext('2d');ctx.fillStyle='#f4f0df';ctx.fillRect(0,0,128,128);ctx.fillStyle='#254d3c';ctx.font='80px Georgia';ctx.textAlign='center';ctx.fillText('A',64,92);const texture=new THREE.CanvasTexture(letterCanvas);texture.colorSpace=THREE.SRGBColorSpace;tag.material.map=texture;
 scene.add(new THREE.HemisphereLight(0xffffff,0x859578,3));const key=new THREE.DirectionalLight(0xfff4de,4);key.position.set(3,5,4);scene.add(key);const rim=new THREE.DirectionalLight(0xffffff,2);rim.position.set(-4,2,-2);scene.add(rim);
 let target=.3,visible=true,disposed=false;bag.rotation.set(.12,.3,-.13);
 const render=()=>renderer.render(scene,camera);
 const resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();render();});resize.observe(host);
 const pointer=e=>{const r=host.getBoundingClientRect();target=(e.clientX-r.left)/r.width*1.4-.7;if(reduced.matches){bag.rotation.y=target;render();}};
 host.addEventListener('pointermove',pointer);
 let last=0;function animate(time){if(disposed)return;const dt=Math.min((time-last)/1000,.1);last=time;bag.rotation.y+=(target-bag.rotation.y)*(1-Math.exp(-5*dt));bag.position.y=Math.sin(time*.0008)*.08;render();}
 function motion(){renderer.setAnimationLoop(visible&&!document.hidden&&!reduced.matches?animate:null);render();}
 const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;motion();});intersection.observe(host);document.addEventListener('visibilitychange',motion);reduced.addEventListener('change',motion);
 const lost=e=>{e.preventDefault();renderer.setAnimationLoop(null);host.hidden=true;};renderer.domElement.addEventListener('webglcontextlost',lost);motion();
 function dispose(){if(disposed)return;disposed=true;renderer.setAnimationLoop(null);resize.disconnect();intersection.disconnect();host.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',motion);reduced.removeEventListener('change',motion);scene.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose();});texture.dispose();renderer.dispose();}
 window.addEventListener('pagehide',dispose,{once:true});return dispose;
}
