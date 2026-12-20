/* js/corridor.js - Коридор этажа (обои, деревянные панели, золотой молдинг, бра) и освещение */
/* ---- материалы стен ---- */
const wallpaper=cvs(512,512,(g,w,h)=>{g.fillStyle='#d9cfb8';g.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=64){g.fillStyle='#e4dbc5';g.fillRect(x+8,0,48,h);g.fillStyle='rgba(168,128,52,.8)';g.fillRect(x+6,0,2,h);g.fillRect(x+56,0,2,h);
        for(let y=0;y<h;y+=64){const cy=y+16+((x/64)%2)*32;g.fillStyle='rgba(168,128,52,.35)';g.beginPath();g.moveTo(x+32,cy-14);g.lineTo(x+41,cy);g.lineTo(x+32,cy+14);g.lineTo(x+23,cy);g.closePath();g.fill()}}
        for(let i=0;i<4500;i++){g.fillStyle=Math.random()<.5?`rgba(255,255,255,${Math.random()*.07})`:`rgba(80,60,30,${Math.random()*.06})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}},[1,1]);
const woodTex=base=>cvs(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=Math.random()<.5?`rgba(0,0,0,${Math.random()*.14})`:`rgba(255,200,140,${Math.random()*.07})`;g.fillRect(Math.random()*w,0,1+Math.random()*2,h)}});
const mPaper=mat({map:wallpaper,roughness:.85,metalness:0}),mWoodD=mat({color:0x3b2415,roughness:.55,metalness:.05}),mWoodP=mat({map:woodTex('#5b3a22'),roughness:.4,metalness:.05}),
mGold=mat({color:0xcaa14c,metalness:.9,roughness:.3}),mCream=mat({color:0xefe7d3,roughness:.8,metalness:0});
/* pl - плоскость, текстура повторяется каждые 2 м (UV масштабируются под размер) */
const pl=(w,h,m,x,y,z,ry)=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/2,u.getY(i)*h/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry||0;S.add(o);return o};
/* ---- коридор: внутри x ±1.95, z от -1.55 (лифт) до -8.55 (телевизор), высота 2.85 ---- */
box(4,.1,7,cFloor,0,-.05,-5.1);box(4,.1,7,cCeil,0,2.85,-5.1);
pl(7,2.85,mPaper,-1.95,1.425,-5.05,Math.PI/2);pl(7,2.85,mPaper,1.95,1.425,-5.05,-Math.PI/2);pl(4,2.85,mPaper,0,1.425,-8.55,0);
pl(.45,2.85,mPaper,-1.725,1.425,-1.549,Math.PI);pl(.45,2.85,mPaper,1.725,1.425,-1.549,Math.PI);pl(3,.35,mPaper,0,2.675,-1.549,Math.PI); // стена вокруг двери лифта
const PG=(7-6*.95)/7,PS=.95+PG;
[-1,1].forEach(s=>{const X=o=>s*(1.95-o);
    box(.025,1,7,mWoodD,X(.0125),.5,-5.05); // деревянная зашивка снизу
    for(let i=0;i<6;i++)box(.02,.62,.95,mWoodP,X(.035),.56,-1.55-PG-.475-i*PS); // филёнки
    box(.05,.14,7,mWoodD,X(.025),.07,-5.05); // плинтус
    box(.06,.06,7,mGold,X(.03),1.02,-5.05); // золотой молдинг
    box(.1,.15,7,mCream,X(.05),2.775,-5.05); // карниз
    box(.03,.03,7,mGold,X(.02),2.68,-5.05)}); // золотая линия под карнизом
/* торцевая стена (телевизор закрывает середину) */
box(3.9,1,.025,mWoodD,0,.5,-8.5375);box(3.9,.14,.05,mWoodD,0,.07,-8.525);box(3.9,.15,.1,mCream,0,2.775,-8.5);
[-1,1].forEach(s=>box(.175,.06,.06,mGold,s*1.8625,1.02,-8.52));
/* на этажах выше 0 телевизора нет: на его месте молдинг и панели (показываются через tvSync) */
const endDeco=[box(3.55,.06,.06,mGold,0,1.02,-8.52)];for(let i=0;i<3;i++)endDeco.push(box(1.1,.62,.02,mWoodP,(i-1)*1.25,.56,-8.515));endDeco.forEach(m=>m.visible=false);
/* бра на стенах: светящийся плафон + мягкое пятно света на обоях (без реальных источников света) */
const mLampG=new THREE.MeshBasicMaterial({color:0xffe3ae});
const glowT=cvs(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const mGlow=new THREE.MeshBasicMaterial({map:glowT,color:0xffbf6a,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false});
[-3,-5.2,-7.4].forEach(z=>[-1,1].forEach(s=>{box(.03,.34,.14,mGold,s*1.93,1.8,z);box(.07,.2,.07,mLampG,s*1.89,1.82,z);
    const o=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),mGlow);o.position.set(s*1.944,1.82,z);o.rotation.y=s>0?-Math.PI/2:Math.PI/2;S.add(o)}));
/* знак этажа на торцевой стене: показывается на этажах выше 0 вместо телевизора (tvSync) */
const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),sm);sp.position.set(0,1.6,-8.47);sp.visible=false;S.add(sp);
const stripM=new THREE.MeshBasicMaterial({color:0xffffff});[-3,-5.2,-7.4].forEach(z=>box(.6,.03,1.6,stripM,0,2.79,z));
/* свет */
const lamp=new THREE.PointLight(0xfff0dc,1.5,9,2),red=new THREE.PointLight(0xff2020,0,8,2),cl=new THREE.PointLight(0xe8f0ff,1.1,14,2);
lamp.position.set(0,2.2,0);red.position.set(0,2.2,.5);cl.position.set(0,2.5,-5);S.add(lamp,red,cl,new THREE.HemisphereLight(0xffffff,0x444455,.25));
