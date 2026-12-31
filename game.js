import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

(() => {
'use strict';
const $ = id => document.getElementById(id);
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const lerp = (a,b,t) => a+(b-a)*t;
const rand = (a,b) => a+Math.random()*(b-a);
const pick = a => a[Math.floor(Math.random()*a.length)];

const MAPS = {
 estate:{name:'HDB Neighbourhood',sky:0x8eb6c4,fog:0x8eb6c4,ground:0x668b59,buildings:[0xc9c5b5,0x9eaaa5,0xb6b6a9,0xd0bfa4,0x8da6a8]},
 waterfront:{name:'Marina Waterfront',sky:0x8bb9c6,fog:0x8bb9c6,ground:0x5a8179,buildings:[0x7a9ca6,0xa6b9b8,0x78949f,0x9bb5b7,0x657f8b]},
 downtown:{name:'Downtown Core',sky:0x91aeba,fog:0x91aeba,ground:0x71786d,buildings:[0x718896,0x8e9da1,0x667c8b,0xa8aba4,0x748d91]}
};
const STOP_NAMES=['Tampines West','Our Tampines Hub','Tampines Avenue 5','Greenview Estate','Tampines Primary','Central Market','Tampines North','Sun Plaza Park','Eastlink Mall','Tampines Street 41','Town Centre','Tampines Interchange'];
const STOP_GAP=340, FIRST_STOP=300, ROUTE_LENGTH=4550, ROUTE_REPEAT=1850, LANES=[-9,-5,-1], BUS_CAPACITY=72;
let selectedMap='estate',state='menu',renderer,scene,camera,bus,cockpit,wheelMeshes=[];
let sceneryRoot,trafficRoot,stopRoot,intersectionRoot,roadMaterial,groundMaterial,roadDashMesh;
let rainField=null,rainGeometry=null,rainPositions=null,sunLight=null,weatherType='clear',rainCount=0;const scrollRoadGroups=[];
let scenery=[],traffic=[],stops=[],intersections=[],clouds=[];
let speed=0,travel=0,score=0,passengers=0,served=0,missed=0,collisions=0,combo=1;
let totalBoarded=0,totalAlighted=0,fareCredits=0,serviceQuality=100,bestScore=0;
let autoStop=true,driverCamera=false,soundOn=true,toastUntil=0,signalPenaltyCooldown=0,stopDwell=0;
let gameTime=0,routeDistance=0;
const input={throttle:false,brake:false};
const keyboard={};
let audioCtx=null,engineOsc=null,engineGain=null;
let lastFrame=performance.now();
const clock=new THREE.Clock();

function material(color,roughness=.8,metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness});}
const M={
 asphalt:material(0x343d42,.96),concrete:material(0xbcbdb4,.9),kerb:material(0xd0cec0,.85),
 white:material(0xf2f0e6,.82),yellow:material(0xf0c94f,.75),dark:material(0x17232b,.82),
 glass:material(0x315565,.28,.12),glassLit:material(0x7ca7ad,.25,.08),rubber:material(0x101418,.96),
 busWhite:material(0xf1eee5,.5),busRed:material(0xb62638,.48),busYellow:material(0xf2c447,.45),
 steel:material(0x44535a,.65,.3),leaf:material(0x36754f,.9),leaf2:material(0x588957,.9),
 trunk:material(0x76523a,.96),red:material(0xef4749,.35),amber:material(0xe8b348,.35),green:material(0x45ca89,.35)
};
function cube(parent,w,h,d,mat,x=0,y=0,z=0){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function cyl(parent,rTop,rBottom,h,mat,x=0,y=0,z=0,segments=10){const o=new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBottom,h,segments),mat);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;}
function sphere(parent,r,mat,x=0,y=0,z=0,segments=10){const o=new THREE.Mesh(new THREE.SphereGeometry(r,segments,8),mat);o.position.set(x,y,z);parent.add(o);return o;}
function plane(parent,w,d,mat,x,y,z){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;parent.add(o);return o;}
function signTexture(title,subtitle=''){const c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d');x.fillStyle='#123c45';x.fillRect(0,0,512,160);x.fillStyle='#f0ce60';x.fillRect(0,0,9,160);x.fillStyle='#f5f3e9';x.font='bold 38px Arial';x.fillText(title.toUpperCase(),28,68);x.fillStyle='#a9c6c6';x.font='bold 20px Arial';x.fillText(subtitle.toUpperCase(),30,112);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function texturedBoard(parent,w,h,title,subtitle,x,y,z){const mat=new THREE.MeshStandardMaterial({map:signTexture(title,subtitle),roughness:.7});const mesh=cube(parent,w,h,.12,mat,x,y,z);return mesh;}
function makeInstancedDashes(xs){const count=xs.length*330,geo=new THREE.BoxGeometry(.11,.025,6.2),mesh=new THREE.InstancedMesh(geo,M.white,count),dummy=new THREE.Object3D();let n=0;for(const x of xs)for(let z=20;z>-5200;z-=16){dummy.position.set(x,.015,z);dummy.updateMatrix();mesh.setMatrixAt(n++,dummy.matrix);}mesh.count=n;mesh.instanceMatrix.needsUpdate=true;roadDashMesh=mesh;scene.add(mesh);}
function makeRoad(){
 const groundTexCanvas=document.createElement('canvas');groundTexCanvas.width=256;groundTexCanvas.height=256;const gx=groundTexCanvas.getContext('2d');gx.fillStyle='#394247';gx.fillRect(0,0,256,256);for(let i=0;i<2400;i++){const shade=Math.floor(rand(45,90));gx.fillStyle='rgba('+shade+','+shade+','+shade+',0.22)';gx.fillRect(Math.random()*256,Math.random()*256,1,1);}const roadTex=new THREE.CanvasTexture(groundTexCanvas);roadTex.wrapS=roadTex.wrapT=THREE.RepeatWrapping;roadTex.repeat.set(3,90);roadTex.colorSpace=THREE.SRGBColorSpace;roadMaterial=new THREE.MeshStandardMaterial({map:roadTex,roughness:.96});
 groundMaterial=material(MAPS[selectedMap].ground,.98);plane(scene,300,5600,groundMaterial,0,-.34,-2750);
 plane(scene,29,5450,roadMaterial,0,0,-2675);
 for(const side of [-1,1]){plane(scene,6.5,5450,M.concrete,side*17.5,0,-2675);cube(scene,.2,.16,5450,M.kerb,side*13.95,.06,-2675);cube(scene,.12,.035,5450,M.white,side*13.5,.025,-2675);}
 cube(scene,1.2,.08,5450,material(0x657a57),0,.05,-2675);
 cube(scene,.12,.035,5450,M.yellow,-.72,.025,-2675);cube(scene,.12,.035,5450,M.yellow,.72,.025,-2675);
 makeInstancedDashes([-7,-3,3,7]);
 const outer=new THREE.Mesh(new THREE.BoxGeometry(.13,.035,5450),M.white);outer.position.set(-13.1,.025,-2675);scene.add(outer);
 const outer2=outer.clone();outer2.position.x=13.1;scene.add(outer2);
 const stopBay=material(0x8f5552,.9),bayGroup=new THREE.Group(),arrowGroup=new THREE.Group();
 for(let i=0;i<12;i++){const z=-FIRST_STOP-i*STOP_GAP;cube(bayGroup,3.5,.026,28,stopBay,-9.2,.02,z);for(let j=0;j<5;j++)cube(bayGroup,.15,.03,1.4,M.white,-11.25,.025,z-10+j*5);}
 scene.add(bayGroup);scrollRoadGroups.push({group:bayGroup,wrap:999999});
 // Repeating bus-lane arrows scroll past the cab with the road.
 for(let z=-70;z>-5200;z-=110){const arrow=cube(arrowGroup,.65,.026,3.7,M.white,-9,.02,z);arrow.rotation.y=0;cube(arrowGroup,.12,.03,1.8,M.white,-9.27,.02,z+1.8).rotation.x=-.55;cube(arrowGroup,.12,.03,1.8,M.white,-8.73,.02,z+1.8).rotation.x=.55;}
 scene.add(arrowGroup);scrollRoadGroups.push({group:arrowGroup,wrap:110});
}
function addWindow(group,x,y,z,side,bright=false){const win=cube(group,.075,.88,1.0,bright?M.glassLit:M.glass,x,y,z);win.rotation.y=side<0?0:Math.PI;return win;}
function makePerson(parent,x,z,shirt=0x354c68){const g=new THREE.Group();cyl(g,.17,.19,.78,material(shirt,.8),0,.55,0,8);sphere(g,.17,material(0xc99570,.9),0,1.08,0,9);cyl(g,.07,.08,.56,M.dark,-.09,.11,0,7);cyl(g,.07,.08,.56,M.dark,.09,.11,0,7);g.position.set(x,0,z);parent.add(g);return g;}
function makeBuilding(side,z,index,theme){
 const g=new THREE.Group(),cfg=MAPS[theme],palette=cfg.buildings;
 const type=index%7,width=type===1?15:rand(9,13),depth=rand(11,16);
 let height=theme==='downtown'?rand(34,58):theme==='waterfront'?rand(27,48):rand(18,34);
 if(type===1)height=10;if(type===3)height=18;if(type===4)height=8;
 const body=material(palette[index%palette.length],.86),accent=material(palette[(index+2)%palette.length],.82);
 cube(g,width,height,depth,body,0,height/2,0);cube(g,width+.4,.35,depth+.4,M.concrete,0,height+.1,0);
 const face=side<0?1:-1,front=face*(width/2+.05);
 if(type===3){for(let f=1.8;f<height-1;f+=3.4){cube(g,width*.92,.15,.18,M.dark,0,f,face*depth*.24);for(let w=-width/2+1;w<width/2;w+=2.2)cube(g,.1,1.55,.16,M.glass,w,f+.82,face*depth*.24);}}
 else if(type===4){cube(g,width+1,.25,depth+1,material(0x758b80),0,7.4,0);for(const px of [-width/2+.6,width/2-.6])for(const pz of [-depth/2+.6,depth/2-.6])cube(g,.22,7,.22,M.steel,px,3.5,pz);for(let x=-width/2+1;x<width/2;x+=2.3)cube(g,1.55,1.35,.08,material(pick([0xc34a3f,0xd4a74c,0x4d8a77,0x50798f])),x,1.4,face*depth*.36);texturedBoard(g,width*.72,.9,'HAWKER CENTRE','LOCAL FOOD',0,6.1,face*(depth/2+.15));}
 else if(type===1){for(let px=-width/2+1.8;px<width/2;px+=2.6){cube(g,1.9,3.4,.14,M.glass,px,2,face*depth/2);cube(g,1.9,.16,.2,M.busYellow,px,.5,face*depth/2+.05);}texturedBoard(g,width*.75,1.15,index%2?'NEIGHBOURHOOD MALL':'MARKET & EATS', 'OPEN DAILY',0,height-.9,face*(depth/2+.16));}
 else{
   const floors=[];for(let floor=2.2;floor<height-1.4;floor+=2.6)floors.push(floor);
   for(const floor of floors)cube(g,width+.25,.12,depth+.25,accent,0,floor,0);
   const cols=[];for(let col=-width/2+1.25;col<width/2-.3;col+=2.1)cols.push(col);
   const windowMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.075,.88,1.0),M.glass,floors.length*cols.length),dummy=new THREE.Object3D();
   const balconyMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,.1,.35),M.concrete,floors.length*cols.length);
   let wi=0,bi=0;for(const floor of floors)for(const col of cols){dummy.position.set(front,floor+.62,col);dummy.updateMatrix();windowMesh.setMatrixAt(wi++,dummy.matrix);if(theme==='estate'&&Math.random()>.38){dummy.position.set(front+face*.2,floor-.12,col);dummy.updateMatrix();balconyMesh.setMatrixAt(bi++,dummy.matrix);}}
   windowMesh.instanceMatrix.needsUpdate=true;windowMesh.castShadow=false;windowMesh.receiveShadow=false;g.add(windowMesh);
   if(bi){balconyMesh.count=bi;balconyMesh.instanceMatrix.needsUpdate=true;balconyMesh.castShadow=true;g.add(balconyMesh);}
   if(theme==='estate'){cube(g,width*.72,.45,1.1,M.dark,0,height+.34,0);for(let a=-1;a<=1;a++)cube(g,1.1,.65,1.0,M.concrete,a*width*.25,height+.75,0);}
   if(type===2)texturedBoard(g,width*.62,1.1,'COMMUNITY SCHOOL','LEARN · PLAY · GROW',0,2.2,face*(depth/2+.14));
   if(type===5){for(let x=-width/2+1;x<width/2;x+=2.4)cube(g,.2,2.6,.22,M.steel,x,1.35,face*(depth/2-.4));}
 }
 g.position.set(side*rand(27,35),0,z);g.userData.baseZ=z;g.userData.recycle=ROUTE_REPEAT;return g;
}
function makeTree(side,z,palm=false){
 const g=new THREE.Group();cyl(g,.22,.3,2.6,M.trunk,0,1.3,0,8);
 if(palm){for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const leaf=cube(g,.18,.12,2.7,M.leaf,Math.sin(a)*.9,2.8+Math.cos(a)*.22,Math.cos(a)*.9);leaf.rotation.y=a;leaf.rotation.x=-.22;}}
 else{const crown=new THREE.Mesh(new THREE.DodecahedronGeometry(1.35,1),M.leaf);crown.position.y=3;crown.scale.set(1.05,1.12,1.0);g.add(crown);}
 g.position.set(side*rand(14.8,16.2),0,z);g.userData.baseZ=z;g.userData.recycle=ROUTE_REPEAT;return g;
}
function makeLamp(side,z){
 const g=new THREE.Group();cyl(g,.08,.11,5.5,M.steel,0,2.75,0,8);cube(g,1.55,.09,.1,M.steel,side*.65,5.4,0);const bulb=sphere(g,.18,new THREE.MeshStandardMaterial({color:0xffe5a4,emissive:0xffd56a,emissiveIntensity:.65}),side*1.35,5.3,0,8);g.position.set(side*14.7,0,z);g.userData.baseZ=z;g.userData.recycle=ROUTE_REPEAT;return g;
}
function makeStreetFurniture(side,z,index){
 const g=new THREE.Group();
 if(index%3===0){
   cube(g,2.1,.18,.62,M.steel,0,.58,0);
   for(const x of [-.82,.82]){cube(g,.12,.55,.12,M.dark,x,.28,0);cube(g,.12,.55,.12,M.dark,x,.28,.46);}
   cube(g,2.05,.12,.12,M.concrete,0,1.02,-.22);
 }else if(index%3===1){
   cube(g,.58,.82,.55,material(0x526b68,.88),0,.48,0);
   cube(g,.64,.12,.61,M.dark,0,.94,0);
   cube(g,.28,.08,.28,M.yellow,0,1.04,0);
 }else{
   for(let n=0;n<4;n++)cyl(g,.08,.11,.72,n%2?M.yellow:M.steel,-.75+n*.5,.36,0,8);
 }
 g.position.set(side*18.45,0,z);g.userData.baseZ=z;g.userData.recycle=ROUTE_REPEAT;return g;
}
function makeBridge(z){
 const g=new THREE.Group();cube(g,33,.55,2.2,material(0xb2b8b2),0,7.2,0);cube(g,33,.12,.18,M.steel,0,7.55,-.95);cube(g,33,.12,.18,M.steel,0,7.55,.95);
 for(let x=-15.8;x<=15.8;x+=2.3){cube(g,.12,1.05,.12,M.steel,x,6.85,-.95);cube(g,.12,1.05,.12,M.steel,x,6.85,.95);}
 for(const x of [-15,15])cube(g,.7,7,.7,M.concrete,x,3.5,0);
 g.position.z=z;g.userData.baseZ=z;g.userData.recycle=ROUTE_REPEAT;return g;
}
function clearGroup(group){for(const c of [...group.children]){c.traverse(o=>{if(o.geometry)o.geometry.dispose();});group.remove(c);}}
function buildCity(theme){
 clearGroup(sceneryRoot);scenery=[];
 for(let i=0;i<28;i++){for(const side of [-1,1]){const z=-55-i*67;const b=makeBuilding(side,z,i+(side===1?2:0),theme);sceneryRoot.add(b);scenery.push(b);}}
 for(let i=0;i<38;i++){for(const side of [-1,1]){const z=15-i*49;const tree=makeTree(side,z,(i+ (side>0?1:0))%4===0);sceneryRoot.add(tree);scenery.push(tree);}}
 for(let i=0;i<30;i++){for(const side of [-1,1]){const l=makeLamp(side,5-i*64);sceneryRoot.add(l);scenery.push(l);}}
 for(let i=0;i<24;i++){for(const side of [-1,1]){const detail=makeStreetFurniture(side,12-i*77,i+(side>0?1:0));sceneryRoot.add(detail);scenery.push(detail);}}
 for(const z of [-850,-1900,-2950,-4050]){const bridge=makeBridge(z);sceneryRoot.add(bridge);scenery.push(bridge);}
 // District-specific waterfront and city details.
 if(theme==='waterfront'){
   const water=material(0x267f91,.32,.12);plane(sceneryRoot,11,165,water,-25,-.12,-650);
   for(let i=0;i<7;i++){const palm=makeTree(-21,-250-i*42,true);sceneryRoot.add(palm);scenery.push(palm);}
   for(let i=0;i<8;i++){const tower=makeBuilding(1,-90-i*145,i+3,theme);tower.position.x=34+((i%2)*5);tower.scale.y=1.18;sceneryRoot.add(tower);scenery.push(tower);}
 }else if(theme==='downtown'){
   for(let i=0;i<8;i++){const tower=makeBuilding(-1,-110-i*150,i+1,theme);tower.position.x=-39-(i%2)*4;tower.scale.y=1.3;sceneryRoot.add(tower);scenery.push(tower);}
 }
}
function makeStop(index){
 const g=new THREE.Group(),people=new THREE.Group();const platform=material(0xbcb9ab,.9),roof=material(0x4a8390,.52,.15);
 cube(g,6,.16,9,platform,-16.4,.05,0);
 cube(g,5.6,.18,6.5,roof,-17.1,3.08,0);
 for(const x of [-19.65,-14.55]){cube(g,.16,2.9,.16,M.steel,x,1.45,0);cube(g,.12,1.6,.12,M.steel,x,2.15,-2.45);}
 cube(g,3.8,.12,.58,M.steel,-17.1,.85,1.2);cube(g,3.5,.08,.12,M.concrete,-17.1,1.03,1.2);
 cube(g,4.9,.09,.11,M.glass,-17.1,2.0,-2.55);
 const sign=cube(g,.9,1.2,.16,material(0xf0d14b),-13.7,2.0,-2.3);texturedBoard(g,.78,.75,'BUS','STOP',-13.7,2.0,-2.19);
 for(let p=0;p<3;p++)makePerson(people,-18.7+p*1.35,rand(-.3,.8),pick([0x365b72,0x8d5149,0x527d65,0x8b7a45,0x67547f]));
 g.add(people);g.position.z=-FIRST_STOP-index*STOP_GAP;g.userData={index,name:STOP_NAMES[index],baseZ:g.position.z,served:false,missed:false,dwell:0,people,sign};stopRoot.add(g);return g;
}
function makeBus(){
 const g=new THREE.Group();cube(g,2.75,2.6,9.9,M.busWhite,0,1.72,0);cube(g,2.78,.72,10.0,M.busRed,0,.73,0);cube(g,2.8,.15,10.02,M.busYellow,0,1.18,0);
 const windshieldMat=new THREE.MeshStandardMaterial({color:0x91c3cc,roughness:.16,metalness:.04,transparent:true,opacity:.4,side:THREE.DoubleSide,depthWrite:false});cube(g,2.5,1.05,.16,windshieldMat,0,2.65,-4.96);cube(g,2.38,.52,.16,M.glass,0,2.38,4.98);
 for(const side of [-1,1]){
   for(const z of [-3.35,-1.45,.55,2.55,4.05]){cube(g,.09,.98,1.45,M.glass,side*1.39,2.45,z);cube(g,.1,.12,1.5,M.busYellow,side*1.43,1.83,z);}
   cube(g,.09,1.55,.12,M.steel,side*1.4,1.68,-.25);cube(g,.08,1.7,.1,M.dark,side*1.53,2.95,-3.9);
   const mirror=cube(g,.18,.34,.5,M.dark,side*1.52,2.8,-4.5);mirror.rotation.y=side*.25;
   for(const z of [-3.25,3.45]){const wheel=new THREE.Group();const tire=new THREE.Mesh(new THREE.CylinderGeometry(.52,.52,.34,20),M.rubber);tire.rotation.z=Math.PI/2;wheel.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.23,.23,.36,16),M.steel);hub.rotation.z=Math.PI/2;wheel.add(hub);for(let spoke=0;spoke<8;spoke++){const a=spoke*Math.PI/4;const peg=cube(wheel,.055,.055,.34,M.concrete,Math.cos(a)*.14,Math.sin(a)*.14,0);peg.rotation.z=a;}wheel.position.set(side*1.38,.52,z);wheel.userData.front=z<0;g.add(wheel);wheelMeshes.push(wheel);}
 }
 // Destination display and front lighting.
 cube(g,1.55,.3,.09,M.dark,0,3.23,-5.02);texturedBoard(g,1.42,.23,'SG-05','TAMPINES',0,3.23,-5.08);
 const headMat=new THREE.MeshStandardMaterial({color:0xfff2c9,emissive:0xffe5a2,emissiveIntensity:1.1});
 for(const x of [-.95,.95]){cube(g,.48,.24,.1,headMat,x,1.65,-5.03);cube(g,.33,.18,.1,M.red,x,1.32,5.02);}
 cube(g,.9,.15,1.25,M.dark,0,3.08,.2);cube(g,1.6,.08,.15,M.busRed,0,3.0,3.5);
 cube(g,1.38,.3,.12,M.dark,0,1.18,-5.06);for(let grille=-.55;grille<=.55;grille+=.22)cube(g,.045,.24,.06,M.steel,grille,1.18,-5.13);
 cube(g,1.2,.12,.12,M.busRed,0,2.95,5.04);texturedBoard(g,1.45,.24,'SG-05','TAMPINES LOOP',0,3.2,5.06);
 // Interior dashboard and steering wheel are visible in driver-camera mode.
 cockpit=new THREE.Group();g.add(cockpit);cube(cockpit,2.4,.42,1.25,M.dark,0,1.18,-3.42);cube(cockpit,1.1,.25,.08,M.steel,-.65,1.48,-4.0);
 const steering=new THREE.Mesh(new THREE.TorusGeometry(.34,.055,12,24),M.dark);steering.position.set(-.62,1.65,-3.98);steering.rotation.x=.22;cockpit.add(steering);
 const dashGlow=cube(cockpit,.58,.16,.025,material(0x5c9aa2,.28,.15),.62,1.62,-3.98);dashGlow.material.emissive=new THREE.Color(0x102a30);dashGlow.material.emissiveIntensity=.35;
 cube(cockpit,.72,.5,.75,M.dark,.65,1.03,-3.6);cube(cockpit,.05,.7,.05,M.steel,.1,1.2,-3.5);
 g.position.set(LANES[0],0,6);scene.add(g);return g;
}
function makeVehicle(kind,direction,lane,z){
 const g=new THREE.Group(),isBus=kind==='city bus',isTruck=kind==='delivery truck',isVan=kind==='van',isTaxi=kind==='taxi';
 const bodyColor={sedan:0x396e87,taxi:0xe1bd46,van:0xd4d8d4,'city bus':0xb72f3b,'delivery truck':0xc7c8bd,SUV:0x303b42}[kind]||0x47758b;
 const bodyMat=material(bodyColor,.56,.04),w=isBus?2.45:isTruck?2.35:2.0,h=isBus?1.75:isTruck?1.45:isVan?1.25:isTaxi?0.9:1.0,d=isBus?6.9:isTruck?5.0:isVan?4.1:3.7;
 cube(g,w,h,d,bodyMat,0,h/2+.3,0);
 const cabH=isBus?1.1:isTruck?.9:.58;
 cube(g,w*.78,cabH,d*(isBus?.58:.48),M.glass,0,h+.3+cabH/2-.05,-d*.07);
 if(isTruck)cube(g,w*.98,h*.8,d*.48,material(0xe2e1d9),0,h*.4+.3,d*.25);
 if(isTaxi){cube(g,.78,.16,.48,M.busYellow,0,h+cabH+.32,0);cube(g,.32,.07,.15,M.dark,0,h+cabH+.42,0);}
 if(isBus){cube(g,w*.92,.18,.16,M.busRed,0,h+.36,d*.42);for(let z=-2.1;z<=2.1;z+=1.3)cube(g,.055,.62,.11,M.glass,w*.51,h+.25,z);}
 for(const side of [-1,1])for(const zWheel of [-d*.34,d*.34]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(isBus?.42:.31,isBus?.42:.31,.2,12),M.rubber);wh.rotation.z=Math.PI/2;wh.position.set(side*(w*.5),.31,zWheel);g.add(wh);}
 const lampMat=new THREE.MeshStandardMaterial({color:0xffefc6,emissive:0xffe9a8,emissiveIntensity:.55});
 const tailMat=new THREE.MeshStandardMaterial({color:0x9e292d,emissive:0x4b080a,emissiveIntensity:.22});
 const brakeMeshes=[];
 for(const x of [-w*.32,w*.32]){
   cube(g,.27,.15,.07,lampMat,x,h*.54+.28,-d*.5);
   const tail=cube(g,.25,.14,.07,tailMat,x,h*.42+.28,d*.5);brakeMeshes.push(tail);
   cube(g,.08,.12,.08,M.dark,x,h+.36,-d*.1);
 }
 g.position.set(lane,0,z);if(direction==='oncoming')g.rotation.y=Math.PI;
 const cruiseSpeed=isBus?11.5:isTruck?10.8:rand(11.5,17.2);
 g.userData={kind,direction,lane,targetLane:lane,cruiseSpeed,currentSpeed:cruiseSpeed,baseZ:z,hit:false,brakeMeshes,changeCooldown:rand(2,6)};
 trafficRoot.add(g);traffic.push(g);return g;
}
function createSignal(parent,x,z){
 const g=new THREE.Group();cyl(g,.075,.1,5.3,M.steel,0,2.65,0,8);cube(g,.55,1.65,.42,M.dark,0,4.45,0);
 const bulbs=[sphere(g,.145,signalMats.redOff,0,4.98,.23),sphere(g,.145,signalMats.amberOff,0,4.45,.23),sphere(g,.145,signalMats.greenOff,0,3.92,.23)];
 g.position.set(x,0,z);parent.add(g);return {group:g,bulbs};
}
function makeIntersection(z,index){
 const g=new THREE.Group();cube(g,58,.05,13,M.asphalt,0,-.025,0);
 for(let i=0;i<8;i++){cube(g,28,.04,.72,M.white,0,.02,-5.0+i*1.35);}
 for(const x of [-13.0,13.0])cube(g,1.0,.12,12,M.kerb,x,.05,0);
 cube(g,27,.04,.35,M.yellow,0,.02,-8.2);
 const signals=[createSignal(g,-13.9,-13.5),createSignal(g,13.9,-13.5)];
 const name=['TAMPINES AVE 4','TAMPINES ST 41','TAMPINES CENTRAL 1','TAMPINES AVE 5'][index%4];
 texturedBoard(g,4.2,.8,name,'LOCAL ROAD',-20,5.2,-2.5);
 g.position.z=z;g.userData={baseZ:z,phase:index*7.5,passed:false,signals,name};intersectionRoot.add(g);return g;
}
function Audio(){
 this.enabled=true;
 this.start=async()=>{try{if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();engineOsc=audioCtx.createOscillator();engineOsc.type='sawtooth';engineGain=audioCtx.createGain();const filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=190;engineOsc.connect(filter);filter.connect(engineGain);engineGain.connect(audioCtx.destination);engineGain.gain.value=0;engineOsc.start();}if(audioCtx.state==='suspended')await audioCtx.resume();}catch(e){console.warn('Audio unavailable',e);}};
 this.update=(v,active)=>{if(!engineOsc||!engineGain||!audioCtx)return;engineOsc.frequency.setTargetAtTime(42+v*2.0,audioCtx.currentTime,.08);engineGain.gain.setTargetAtTime(this.enabled&&active ? .013+v*.00042 : 0,audioCtx.currentTime,.15);};
 this.beep=(freq=700,dur=.14)=>{if(!this.enabled||!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.07,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+dur);};
 this.horn=()=>{if(!this.enabled||!audioCtx)return;for(const f of [310,390]){const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='square';osc.frequency.value=f;gain.gain.setValueAtTime(.055,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.42);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.43);}};
}
const audio=new Audio();
function createRainField(){
 const mobile=matchMedia('(max-width: 760px)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
 rainCount=mobile?650:1450;rainPositions=new Float32Array(rainCount*3);
 for(let i=0;i<rainCount;i++){
   rainPositions[i*3]=rand(-24,24);rainPositions[i*3+1]=rand(1,27);rainPositions[i*3+2]=rand(-58,24);
 }
 rainGeometry=new THREE.BufferGeometry();rainGeometry.setAttribute('position',new THREE.BufferAttribute(rainPositions,3));
 const rainMaterial=new THREE.PointsMaterial({color:0xc7e3ee,size:mobile?.12:.16,transparent:true,opacity:.48,depthWrite:false});
 rainField=new THREE.Points(rainGeometry,rainMaterial);rainField.frustumCulled=false;rainField.visible=false;scene.add(rainField);
}
function chooseWeather(){
 const roll=Math.random();weatherType=roll<.55?'clear':roll<.79?'cloudy':'rain';
 const cfg=MAPS[selectedMap],isRain=weatherType==='rain',isCloud=weatherType==='cloudy';
 scene.background.setHex(isRain?0x70848e:isCloud?0x879aa2:cfg.sky);
 scene.fog.color.setHex(isRain?0x70848e:isCloud?0x879aa2:cfg.fog);
 scene.fog.near=isRain?55:isCloud?75:105;scene.fog.far=isRain?260:isCloud?330:390;
 if(sunLight){sunLight.intensity=isRain?.72:isCloud?1.25:2.15;sunLight.color.setHex(isRain?0xc9d9e0:isCloud?0xe1e9e7:0xffe8c4);}
 if(roadMaterial){roadMaterial.roughness=isRain?.5:.96;roadMaterial.metalness=isRain?.12:0;roadMaterial.color.setHex(isRain?0xb8c6cb:0xffffff);}
 if(rainField)rainField.visible=isRain;
 $('weatherName').textContent=isRain?'LIGHT RAIN':isCloud?'OVERCAST':'TROPICAL SUN';
 $('weatherIcon').textContent=isRain?'☂':isCloud?'☁':'☀';
}
function updateWeather(dt){
 if(!rainField||weatherType!=='rain')return;
 rainField.position.set(camera.position.x,0,camera.position.z);
 for(let i=0;i<rainCount;i++){
   const k=i*3;rainPositions[k+1]-=19*dt;rainPositions[k]+=0.8*dt;
   if(rainPositions[k+1]<0){rainPositions[k]=rand(-24,24);rainPositions[k+1]=rand(12,27);rainPositions[k+2]=rand(-58,24);}
 }
 rainGeometry.attributes.position.needsUpdate=true;
}
function initRenderer(){
 scene=new THREE.Scene();scene.background=new THREE.Color(MAPS[selectedMap].sky);scene.fog=new THREE.Fog(MAPS[selectedMap].fog,105,390);
 camera=new THREE.PerspectiveCamera(64,innerWidth/innerHeight,.1,600);camera.position.set(-9,8.2,31);
 const mobile=matchMedia('(max-width: 760px)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
 renderer=new THREE.WebGLRenderer({canvas:$('world'),antialias:!mobile,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.35:1.7));renderer.setSize(innerWidth,innerHeight);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 scene.add(new THREE.HemisphereLight(0xe2f5ff,0x52604b,1.65));
 sunLight=new THREE.DirectionalLight(0xffe8c4,2.15);sunLight.position.set(-35,48,20);sunLight.castShadow=true;sunLight.shadow.mapSize.set(mobile?512:1024,mobile?512:1024);sunLight.shadow.camera.left=-42;sunLight.shadow.camera.right=42;sunLight.shadow.camera.top=55;sunLight.shadow.camera.bottom=-55;sunLight.shadow.camera.near=1;sunLight.shadow.camera.far=150;sunLight.shadow.bias=-.00025;scene.add(sunLight);
 const skyGlow=new THREE.Mesh(new THREE.SphereGeometry(6,16,12),new THREE.MeshBasicMaterial({color:0xffe9ad}));skyGlow.position.set(-65,70,-360);scene.add(skyGlow);
 sceneryRoot=new THREE.Group();trafficRoot=new THREE.Group();stopRoot=new THREE.Group();intersectionRoot=new THREE.Group();scene.add(sceneryRoot,trafficRoot,stopRoot,intersectionRoot);createRainField();
}
function buildWorld(theme){
 selectedMap=theme;const cfg=MAPS[theme];scene.background.setHex(cfg.sky);scene.fog.color.setHex(cfg.fog);groundMaterial.color.setHex(cfg.ground);
 buildCity(theme);
 clearGroup(stopRoot);stops=[];for(let i=0;i<12;i++)stops.push(makeStop(i));
 clearGroup(intersectionRoot);intersections=[];[-810,-1510,-2530,-3550].forEach((z,i)=>intersections.push(makeIntersection(z,i)));
}
function resetTraffic(){
 clearGroup(trafficRoot);traffic=[];
 const types=['sedan','taxi','van','SUV','delivery truck','city bus'];
 // Spread traffic over the full route so the city never feels empty.
 for(let i=0;i<42;i++){const lane=LANES[i%3];const z=-100-i*58+rand(-18,18);makeVehicle(pick(types),'same',lane,z);}
 for(let i=0;i<30;i++){const lane=[1,5,9][i%3];const z=-120-i*58+rand(-18,18);makeVehicle(pick(types),'oncoming',lane,z);}
}
function resetRun(){
 input.throttle=false;input.brake=false;speed=0;travel=0;routeDistance=0;score=0;passengers=0;totalBoarded=0;totalAlighted=0;fareCredits=0;serviceQuality=100;served=0;missed=0;collisions=0;combo=1;stopDwell=0;gameTime=0;signalPenaltyCooldown=0;driverCamera=false;autoStop=true;bus.userData.indicatorTime=0;
 bus.position.set(LANES[0],0,6);bus.rotation.set(0,0,0);bus.visible=true;
 for(const s of stops){s.position.z=s.userData.baseZ;s.visible=true;s.userData.served=false;s.userData.missed=false;s.userData.dwell=0;s.userData.people.visible=true;}
 for(const j of intersections){j.position.z=j.userData.baseZ;j.userData.passed=false;}
 for(const o of scenery){o.position.z=o.userData.baseZ;}
 if(roadDashMesh)roadDashMesh.position.z=0;for(const item of scrollRoadGroups)item.group.position.z=0;if(roadMaterial.map)roadMaterial.map.offset.y=0;
 resetTraffic();
 updateToggles();$('cameraBtn').querySelector('b').textContent='CHASE';$('assistBtn').querySelector('b').textContent='ON';
}
function updateToggles(){
 $('assistBtn').classList.toggle('active',autoStop);$('assistBtn').querySelector('b').textContent=autoStop?'ON':'OFF';
 $('soundBtn').classList.toggle('active',soundOn);$('soundBtn').querySelector('b').textContent=soundOn?'ON':'OFF';audio.enabled=soundOn;
}
function toast(title,message,duration=2.4){$('toastTitle').textContent=title;$('toastMessage').textContent=message;$('driveToast').classList.remove('hidden');toastUntil=gameTime+duration;$('toastRegion').textContent=title+'. '+message;}
function setPrompt(show,title,text){$('stopPrompt').classList.toggle('hidden',!show);if(show){$('stopPromptTitle').textContent=title;$('stopPromptText').textContent=text;}}
function laneIndex(){let best=0;for(let i=1;i<LANES.length;i++)if(Math.abs(bus.position.x-LANES[i])<Math.abs(bus.position.x-LANES[best]))best=i;return best;}
function shiftLane(direction){
 if(state!=='drive')return;const next=clamp(laneIndex()+direction,0,2);if(next===laneIndex())return;bus.userData.targetX=LANES[next];bus.userData.indicator=direction;bus.userData.indicatorTime=gameTime+1.1;audio.beep(520,.055);
}
function getNextStop(){return stops.find(s=>!s.userData.served&&!s.userData.missed)||null;}
function updateHud(stop,dist,percent){
 $('speedValue').textContent=Math.round(speed*3.6);$('passengerValue').textContent=passengers.toString();$('scoreValue').textContent=Math.floor(Math.max(0,score)).toString().padStart(5,'0');$('comboValue').textContent='x'+combo;$('fareValue').textContent=String(fareCredits);$('qualityValue').textContent=Math.round(serviceQuality)+'%';
 $('routePercent').textContent=Math.round(percent*100)+'%';$('routeProgressBar').style.width=(percent*100)+'%';
 if(stop){$('stationNumber').textContent=String(stop.userData.index+1).padStart(2,'0')+' / 12';$('nextStopName').textContent=stop.userData.name;$('stopDistance').textContent=Math.max(0,Math.round(dist));$('distanceBar').style.width=(clamp(1-dist/STOP_GAP,0,1)*100)+'%';
   let advice='Keep left and prepare to pull in.';if(laneIndex()!==0)advice='Move to the far-left lane for this stop.';else if(dist<70)advice=autoStop?'Auto-stop assist is preparing to brake.':'Brake smoothly at the stop marker.';if(dist<22)advice='Hold position at the stop and board passengers.';$('stopAdvice').textContent=advice;
 }else{$('nextStopName').textContent='Route complete';$('stationNumber').textContent='12 / 12';$('stopDistance').textContent='—';$('distanceBar').style.width='100%';$('stopAdvice').textContent='Return to the interchange.';}
}
function updateSignals(dt){
 let nearestRed=false,nearestDist=Infinity;
 for(const j of intersections){
  const dist=6-j.position.z;const phase=(gameTime+j.userData.phase)%28;const light=phase<11?'red':phase<14?'amber':'green';
  for(const sig of j.userData.signals){sig.bulbs[0].material=light==='red'?signalMats.redOn:signalMats.redOff;sig.bulbs[1].material=light==='amber'?signalMats.amberOn:signalMats.amberOff;sig.bulbs[2].material=light==='green'?signalMats.greenOn:signalMats.greenOff;}
  if(dist>0&&dist<90&&light==='red'&&dist<nearestDist){nearestDist=dist;nearestRed=true;}
  if(!j.userData.passed&&j.position.z>15){
    j.userData.passed=true;
    if(light==='red'&&speed>2&&signalPenaltyCooldown<=0){score=Math.max(0,score-240);combo=1;serviceQuality=Math.max(0,serviceQuality-10);signalPenaltyCooldown=2;toast('RED LIGHT','Signal violation · -240 points');audio.beep(190,.3);}
    else if(light==='green'&&speed<17){score+=40;}
  }
 }
 $('signalAlert').classList.toggle('hidden',!nearestRed);
}
const signalMats={redOn:new THREE.MeshStandardMaterial({color:0xff4545,emissive:0xd80000,emissiveIntensity:1.8}),amberOn:new THREE.MeshStandardMaterial({color:0xffd05b,emissive:0xc78208,emissiveIntensity:1.8}),greenOn:new THREE.MeshStandardMaterial({color:0x45ec96,emissive:0x00a653,emissiveIntensity:1.8}),redOff:material(0x4c2528),amberOff:material(0x4c4126),greenOff:material(0x254234)};
function updateStops(dt,distances){
 const stop=getNextStop();if(!stop)return {stop:null,dist:0,autoBrake:false};
 const dist=6-stop.position.z;const inBay=laneIndex()===0&&Math.abs(bus.position.x-LANES[0])<.8;
 const brakeAt=14+(speed*speed)/(2*6.1)+2;const autoBrake=autoStop&&inBay&&dist<brakeAt&&dist>4;
 const near=dist<90&&dist> -10;
 setPrompt(near,'APPROACHING STATION',inBay?'Stop close to the shelter and board passengers.':'Move to the far-left lane before the station.');
 if(dist<=18&&dist>=-3&&inBay&&speed<1.45){
   stop.userData.dwell+=dt;stopDwell=stop.userData.dwell;
   $('stopPromptTitle').textContent='BOARDING PASSENGERS';$('stopPromptText').textContent='Please hold · doors open · '+Math.max(0,Math.ceil(2.5-stop.userData.dwell))+'s';
   if(stop.userData.dwell>=2.5){
     stop.userData.served=true;served++;const alighting=Math.min(passengers,Math.floor(rand(3,13)));passengers-=alighting;totalAlighted+=alighting;
     const boarded=Math.min(Math.floor(rand(14,31)),BUS_CAPACITY-passengers);passengers+=boarded;totalBoarded+=boarded;fareCredits+=boarded*12;
     const stopAccuracy=Math.round(160*clamp(1-Math.abs(dist-8)/18,0,1));
     combo=Math.min(8,combo+1);const points=500+boarded*12+combo*35+stopAccuracy;score+=points;serviceQuality=Math.min(100,serviceQuality+2);stop.userData.people.visible=false;
     toast('STATION SERVED',boarded+' boarded · '+alighting+' alighted · +'+points+' points');audio.beep(880,.22);audio.beep(1180,.3);setPrompt(false,'','');
     stopDwell=0;if(served===12)toast('ALL STATIONS SERVED','Complete the final stretch to the interchange.',4);
   }
 }else if(dist<-12){
   stop.userData.missed=true;missed++;combo=1;serviceQuality=Math.max(0,serviceQuality-8);score=Math.max(0,score-350);toast('STOP MISSED','Keep an eye on the next station · -350 points');setPrompt(false,'','');stopDwell=0;
 }
 if(!near&&dist>90)setPrompt(false,'','');
 return {stop:getNextStop(),dist,autoBrake};
}
function updateTraffic(dt){
 for(const v of traffic){
   const u=v.userData;
   const lanes=u.direction==='oncoming'?[1,5,9]:LANES;
   let target=u.cruiseSpeed;
   let leader=null,leaderGap=Infinity;

   // Same-direction vehicles follow a safe gap instead of ghosting through one another.
   if(u.direction==='same'){
     for(const other of traffic){
       if(other===v||other.userData.direction!=='same')continue;
       if(Math.abs(other.position.x-v.position.x)>1.75||other.position.z>=v.position.z)continue;
       const gap=v.position.z-other.position.z;
       if(gap<leaderGap){leaderGap=gap;leader=other;}
     }
     if(leader&&leaderGap<32){
       const gapFactor=clamp((leaderGap-5)/27,0,1);
       target=Math.min(target,leader.userData.currentSpeed*gapFactor);
     }

     // AI vehicles react to the same signal cycle as the player.
     for(const junction of intersections){
       const gap=junction.position.z-v.position.z;
       if(gap<=0||gap>42)continue;
       const phase=(gameTime+junction.userData.phase)%28;
       const light=phase<11?'red':phase<14?'amber':'green';
       if(light!=='green')target=Math.min(target,Math.max(0,(gap-6)*.58));
     }

     // A slow vehicle may change lane when a neighbouring lane is clear.
     u.changeCooldown-=dt;
     if(leader&&leaderGap<16&&u.changeCooldown<=0){
       const alternatives=lanes.filter(candidate=>candidate!==u.targetLane&&traffic.every(other=>
         other===v||other.userData.direction!=='same'||
         Math.abs(other.position.x-candidate)>1.55||
         Math.abs(other.position.z-v.position.z)>24
       ));
       if(alternatives.length&&Math.random()<.18){
         u.targetLane=pick(alternatives);
         u.changeCooldown=rand(4,8);
       }
     }
   }

   u.currentSpeed=THREE.MathUtils.damp(u.currentSpeed,target,target<u.currentSpeed?3.2:0.85,dt);
   v.position.x=THREE.MathUtils.damp(v.position.x,u.targetLane,2.0,dt);
   const relative=u.direction==='oncoming'?speed+u.currentSpeed:speed-u.currentSpeed;
   v.position.z+=relative*dt;
   const braking=target<u.currentSpeed-.55;
   for(const light of u.brakeMeshes)light.material.emissiveIntensity=braking?.95:.22;

   if(v.position.z>32){
     u.hit=false;u.targetLane=pick(lanes);u.lane=u.targetLane;v.position.x=u.targetLane;
     v.position.z=-rand(750,1500);
     u.cruiseSpeed=u.kind==='city bus'?11.5:u.kind==='delivery truck'?10.8:rand(11.5,17.2);
     u.currentSpeed=u.cruiseSpeed;
   }
   if(!u.hit&&Math.abs(v.position.z-6)<4.7&&Math.abs(v.position.x-bus.position.x)<2.35&&speed>3){
     u.hit=true;collisions++;combo=1;serviceQuality=Math.max(0,serviceQuality-8);score=Math.max(0,score-300);speed*=.38;
     toast('TRAFFIC CONTACT','Keep a safe following distance · -300 points');
     audio.beep(140,.4);camera.position.x+=rand(-.5,.5);
   }
 }
}
function updateScenery(dz){for(const o of scenery){o.position.z+=dz;if(o.position.z>80)o.position.z-=ROUTE_REPEAT;}}
function endRun(){
 state='end';audio.update(0,false);input.throttle=false;input.brake=false;$('gameHUD').classList.add('hidden');$('endScreen').classList.remove('hidden');
 const final=Math.floor(Math.max(0,score));
 try{const saved=Number(localStorage.getItem('bussim.personalBest')||0);bestScore=Math.max(bestScore,saved);if(final>bestScore){bestScore=final;localStorage.setItem('bussim.personalBest',String(bestScore));}}catch(error){console.warn('Personal best could not be saved',error);}
 $('finalScore').textContent=final.toString().padStart(5,'0');$('resultPassengers').textContent=totalBoarded;$('resultStops').textContent=served+' / 12';$('resultCollisions').textContent=collisions;
 $('resultRevenue').textContent=String(fareCredits);$('resultQuality').textContent=Math.round(serviceQuality)+'%';$('resultBest').textContent=String(bestScore);
 $('resultSummary').textContent='You travelled '+Math.floor(travel)+' metres, boarded '+totalBoarded+', alighted '+totalAlighted+', served '+served+' stations and missed '+missed+'.';
 $('resultRating').textContent=serviceQuality>=95&&collisions===0&&missed===0?'MASTER DRIVER · FLAWLESS SERVICE':serviceQuality>=82?'GOOD SERVICE · KEEP IT SMOOTH':'SHIFT COMPLETE · ROOM TO IMPROVE';
}
function updateGame(dt){
 gameTime+=dt;const stop=getNextStop();const stopDist=stop?6-stop.position.z:9999;const leftLane=laneIndex()===0;
 const brakeAt=14+(speed*speed)/(2*6.1)+2;const autoBraking=autoStop&&leftLane&&stop&&stopDist<brakeAt&&stopDist>4;
 let targetSpeed=input.brake||autoBraking?0:(input.throttle?19.4:13.8);
 const accel=targetSpeed<speed?5.8:(speed<5?2.2:1.15);speed=targetSpeed<speed?Math.max(targetSpeed,speed-accel*dt):Math.min(targetSpeed,speed+accel*dt);
 const dz=speed*dt;travel+=dz;routeDistance=clamp(travel/ROUTE_LENGTH,0,1);
 const targetX=bus.userData.targetX??LANES[0];bus.position.x=THREE.MathUtils.damp(bus.position.x,targetX,4.4,dt);
 const steer=clamp((targetX-bus.position.x)*.12,-.23,.23);bus.rotation.z=THREE.MathUtils.damp(bus.rotation.z,-steer,4,dt);bus.rotation.y=THREE.MathUtils.damp(bus.rotation.y,steer*.28,4,dt);bus.position.y=.012+Math.sin(gameTime*speed*.55)*.014+(input.brake?-.012:0);
 const pitchTarget=input.brake||autoBraking?-.022:input.throttle?.009:0;bus.rotation.x=THREE.MathUtils.damp(bus.rotation.x,pitchTarget,3.2,dt);
 for(const wheel of wheelMeshes){wheel.rotation.x+=speed*dt*1.55;if(wheel.userData.front)wheel.rotation.y=steer*.42;}
 const braking=input.brake||autoBraking;for(const light of bus.userData.brakeLights||[])light.material.emissiveIntensity=braking?1.65:.24;
 updateScenery(dz);updateWeather(dt);
 if(roadDashMesh){roadDashMesh.position.z+=dz;if(roadDashMesh.position.z>16)roadDashMesh.position.z-=16;}
 for(const item of scrollRoadGroups){item.group.position.z+=dz;if(item.group.position.z>item.wrap)item.group.position.z-=item.wrap;}
 if(roadMaterial.map)roadMaterial.map.offset.y=(roadMaterial.map.offset.y+dz/5450)%1;
 for(const s of stops)s.position.z+=dz;
 for(const j of intersections)j.position.z+=dz;
 const stopState=updateStops(dt);
 updateTraffic(dt);updateSignals(dt);signalPenaltyCooldown=Math.max(0,signalPenaltyCooldown-dt);
 if(bus.userData.indicatorTime>gameTime){const visible=Math.floor(gameTime*5)%2===0;bus.userData.indicatorLights.forEach(m=>m.visible=visible);}else bus.userData.indicatorLights.forEach(m=>m.visible=false);
 // A small reward for calm steering and keeping a sensible road speed.
 if(speed>7&&speed<15&&collisions===0)score+=dt*1.2;
 updateCamera(dt);
 updateHud(stopState.stop,stopState.dist,routeDistance);
 if(toastUntil<gameTime)$('driveToast').classList.add('hidden');
 audio.update(speed,state==='drive');
 if(travel>=ROUTE_LENGTH)endRun();
}
function updateCamera(dt){
 const targetFov=driverCamera?70:clamp(62+speed*.42,62,70);camera.fov=lerp(camera.fov,targetFov,Math.min(1,dt*3));camera.updateProjectionMatrix();
 if(driverCamera){
  const eye=bus.localToWorld(new THREE.Vector3(-.54,2.55,-2.7));const look=bus.localToWorld(new THREE.Vector3(-.54,2.45,-34));camera.position.lerp(eye,1-Math.exp(-dt*5));camera.lookAt(look);
 }else{
  const desired=new THREE.Vector3(bus.position.x*.58,7.9,31);camera.position.lerp(desired,1-Math.exp(-dt*2.35));camera.lookAt(bus.position.x*.25,1.55,-17);
 }
}
function toggleCamera(){driverCamera=!driverCamera;$('cameraBtn').querySelector('b').textContent=driverCamera?'DRIVER':'CHASE';toast('CAMERA CHANGED',driverCamera?'Driver-seat view':'Third-person chase view',1.6);}
function startGame(){
 audio.start();state='drive';$('menuScreen').classList.add('hidden');$('pauseScreen').classList.add('hidden');$('endScreen').classList.add('hidden');$('helpScreen').classList.add('hidden');$('gameHUD').classList.remove('hidden');
 resetRun();chooseWeather();toast('WELCOME ABOARD','12 stations · keep left · enjoy your shift.',3);
}
function pauseGame(){if(state!=='drive')return;state='paused';$('pauseScreen').classList.remove('hidden');input.throttle=false;input.brake=false;audio.update(0,false);}
function resumeGame(){if(state!=='paused')return;state='drive';$('pauseScreen').classList.add('hidden');}
function dispatch(){input.throttle=false;input.brake=false;state='menu';$('pauseScreen').classList.add('hidden');$('endScreen').classList.add('hidden');$('helpScreen').classList.add('hidden');$('gameHUD').classList.add('hidden');$('menuScreen').classList.remove('hidden');input.throttle=false;input.brake=false;audio.update(0,false);}
function setupInput(){
 $('startBtn').onclick=startGame;$('howBtn').onclick=()=>$('helpScreen').classList.remove('hidden');
 document.querySelectorAll('.map-option').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.map-option').forEach(x=>x.classList.toggle('active',x===b));buildWorld(b.dataset.map);}));
 $('closeHelpBtn').onclick=()=>$('helpScreen').classList.add('hidden');$('closeHelpBtnBottom').onclick=()=>$('helpScreen').classList.add('hidden');
 $('steerLeft').onclick=()=>shiftLane(-1);$('steerRight').onclick=()=>shiftLane(1);
 const hold=(id,key)=>{const b=$(id);const down=e=>{e.preventDefault();input[key]=true;b.classList.add('pressed');};const up=()=>{input[key]=false;b.classList.remove('pressed');};b.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave','lostpointercapture'].forEach(ev=>b.addEventListener(ev,up));};
 hold('accelerateBtn','throttle');hold('brakeBtn','brake');
 $('hornBtn').addEventListener('pointerdown',e=>{e.preventDefault();audio.start();audio.horn();toast('HORN','Traffic, please give way.',1.0);});
 $('assistBtn').onclick=()=>{autoStop=!autoStop;updateToggles();toast('AUTO STOP',autoStop?'Station braking assist enabled.':'Manual station braking enabled.',1.4);};
 $('cameraBtn').onclick=toggleCamera;$('soundBtn').onclick=()=>{soundOn=!soundOn;audio.enabled=soundOn;if(soundOn)audio.start();updateToggles();};
 $('pauseBtn').onclick=pauseGame;$('pauseHudBtn').onclick=pauseGame;$('resumeBtn').onclick=resumeGame;$('restartBtn').onclick=startGame;$('exitBtn').onclick=dispatch;
 $('playAgainBtn').onclick=startGame;$('resultMenuBtn').onclick=dispatch;
 window.addEventListener('keydown',e=>{
   if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))e.preventDefault();
   if(e.repeat)return;keyboard[e.key.toLowerCase()]=true;
   if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')shiftLane(-1);
   if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')shiftLane(1);
   if(e.key==='ArrowUp'||e.key.toLowerCase()==='w')input.throttle=true;
   if(e.key==='ArrowDown'||e.key.toLowerCase()==='s'||e.code==='Space')input.brake=true;
   if(e.key.toLowerCase()==='h'){audio.start();audio.horn();}
   if(e.key.toLowerCase()==='v')toggleCamera();
   if(e.key.toLowerCase()==='p'||e.key==='Escape'){if(state==='drive')pauseGame();else if(state==='paused')resumeGame();}
 });
 window.addEventListener('keyup',e=>{keyboard[e.key.toLowerCase()]=false;if(e.key==='ArrowUp'||e.key.toLowerCase()==='w')input.throttle=false;if(e.key==='ArrowDown'||e.key.toLowerCase()==='s'||e.code==='Space')input.brake=false;});
 window.addEventListener('blur',()=>{input.throttle=false;input.brake=false;});
 window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(max-width:760px)').matches?1.35:1.7));});
}
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min(.05,Math.max(0,(now-lastFrame)/1000));lastFrame=now;
 if(state==='drive')updateGame(dt);else if(state==='menu'){$('world').style.filter='saturate(1.05)';}
 renderer.render(scene,camera);
}
function boot(){
 initRenderer();makeRoad();bus=makeBus();bus.userData.targetX=LANES[0];bus.userData.indicator=0;bus.userData.indicatorTime=0;bus.userData.indicatorLights=[];bus.userData.brakeLights=[];
 const brakeMat=new THREE.MeshStandardMaterial({color:0x9f2229,emissive:0x63070b,emissiveIntensity:.24});
 for(const side of [-1,1]){
   const frontSignal=new THREE.Mesh(new THREE.BoxGeometry(.22,.18,.12),M.amber);frontSignal.position.set(side*1.41,1.45,-4.95);bus.add(frontSignal);bus.userData.indicatorLights.push(frontSignal);
   const rearSignal=new THREE.Mesh(new THREE.BoxGeometry(.22,.18,.12),M.amber);rearSignal.position.set(side*1.41,1.45,5.04);bus.add(rearSignal);bus.userData.indicatorLights.push(rearSignal);
   const brakeLight=cube(bus,.42,.2,.1,brakeMat,side*.91,1.68,5.05);bus.userData.brakeLights.push(brakeLight);
   const headlamp=new THREE.SpotLight(0xffe6b2,.55,38,Math.PI/7,.45,1.4);headlamp.position.set(side*.82,1.73,-4.98);headlamp.target.position.set(side*.82,.2,-34);bus.add(headlamp);bus.add(headlamp.target);
 }
 buildWorld(selectedMap);resetTraffic();setupInput();
 camera.lookAt(0,1,-14);$('loadingScreen').classList.add('hidden');requestAnimationFrame(animate);
}
try{boot();}catch(error){console.error(error);$('loadingScreen').innerHTML='<div class="loading-mark">BUS<span>SIM</span></div><h2>3D ENGINE ERROR</h2><p>'+String(error.message||error)+'</p>';}
})();