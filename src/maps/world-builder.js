export function buildWorld(THREE, scene, config) {
  const group=new THREE.Group();scene.add(group);
  const mat=(color,roughness=.78)=>new THREE.MeshStandardMaterial({color,roughness});
  const ball=(material,pos,scale)=>{const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),material);mesh.position.set(...pos);mesh.scale.set(...scale);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  const box=(material,pos,size)=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size),material);mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  const cyl=(material,pos,rTop,rBottom,height,n=18)=>{const mesh=new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBottom,height,n),material);mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  const groundMat=mat(config.ground), pathMat=mat(config.path), accent=mat(config.accent), wood=mat('#9a6948'), leaf=mat(config.accent), pale=mat('#fff5df');
  const ground=new THREE.Mesh(new THREE.CircleGeometry(62,96),groundMat);ground.rotation.x=-Math.PI/2;ground.position.y=-.16;ground.receiveShadow=true;group.add(ground);
  const distantPalette=['#6b9b72','#a6d6e7','#d6b477','#4b9ba3','#8b77ad','#7faeb8'];const mountainMat=mat(distantPalette[(config.world-1)%distantPalette.length],.94);
  for(let i=0;i<22;i++){const a=i*Math.PI*2/22,r=48+(i%3)*3,h=10+(i*7%9);const peak=new THREE.Mesh(new THREE.ConeGeometry(6+(i%4),h,7),mountainMat);peak.position.set(Math.cos(a)*r,h*.43-1,Math.sin(a)*r);peak.rotation.y=a;peak.castShadow=true;peak.receiveShadow=true;group.add(peak);const snow=(config.world===2||config.world===5)&&i%2===0;if(snow){const cap=new THREE.Mesh(new THREE.ConeGeometry(2.4,h*.24,7),mat('#f4f6f1'));cap.position.set(peak.position.x,h*.83-1,peak.position.z);cap.rotation.y=a;group.add(cap)}}
  // A winding trail connects the six discovery spots; alternate routes vary in shape.
  const route=new THREE.Shape();
  if(Number(config.id)%2){route.moveTo(-2.7,-15);route.bezierCurveTo(-4,-7,3.5,-6,1.5,0);route.bezierCurveTo(-.5,6,-4,9,-2.7,15);route.lineTo(2.2,15);route.bezierCurveTo(1.2,9,5,6,5,0);route.bezierCurveTo(5,-7,.2,-8,2.4,-15)}
  else {route.moveTo(-2.4,-15);route.bezierCurveTo(-1,-9,-.3,-5,-3,0);route.bezierCurveTo(-5,4,-1,10,-2.4,15);route.lineTo(2.5,15);route.bezierCurveTo(1.3,10,5,4,1.8,0);route.bezierCurveTo(-.7,-5,2.5,-10,2.4,-15)}
  route.closePath();const trail=new THREE.Mesh(new THREE.ShapeGeometry(route,28),pathMat);trail.rotation.x=-Math.PI/2;trail.position.y=-.145;trail.receiveShadow=true;group.add(trail);
  scene.background=new THREE.Color(config.sky);scene.fog=new THREE.Fog(config.sky,40,112);
  // Soft hills form the far edge of each small island world.
  for(let i=0;i<9;i++){const x=-28+i*7;ball(mat(i%2?'#90cf8d':'#a8d994'),[x,-1.4,-24-(i%3)*3],[6,3+(i%4),3.1]);}
  function tree(x,z,s=1,kind=config.landmark){
    const trunk=kind==='candy'?mat('#d37ab0'):wood;cyl(trunk,[x,.72*s,z],.18*s,.27*s,1.45*s);
    if(kind==='sakura'){ball(mat('#f5a8c3'),[x,1.8*s,z],[1.12*s,.92*s,1.04*s]);ball(mat('#ffd5df'),[x-.45*s,2.07*s,z],[.61*s,.55*s,.6*s]);}
    else if(kind==='mushroom'){cyl(mat('#e8e1c4'),[x,1.55*s,z],.34*s,.22*s,1.1*s);ball(mat('#bb68d0'),[x,2.18*s,z],[.9*s,.4*s,.83*s]);for(let k=0;k<3;k++)ball(pale,[x-.42*s+k*.4*s,2.22*s,z+.5*s],[.08*s,.08*s,.08*s]);}
    else if(kind==='sunflower'){cyl(mat('#4f9950'),[x,1.35*s,z],.08*s,.12*s,2.1*s);ball(mat('#8a522d'),[x,2.55*s,z],[.2*s,.2*s,.2*s]);for(let k=0;k<8;k++){const a=k*Math.PI/4;ball(mat('#ffd04b'),[x+Math.cos(a)*.34*s,2.55*s+Math.sin(a)*.34*s,z],[.2*s,.12*s,.16*s]);}}
    else if(kind==='maple'){ball(mat('#d96843'),[x,1.85*s,z],[1.1*s,1.05*s,1.05*s]);ball(mat('#f09a4e'),[x+.45*s,2.17*s,z],[.56*s,.55*s,.58*s]);}
    else if(kind==='coral'){for(let b=0;b<4;b++)cyl(mat(b%2?'#ff8c83':'#f5799b'),[x+(b-1.5)*.16*s,1.3*s+(b%2)*.3*s,z],.07*s,.16*s,1.2*s,10);ball(mat('#75d5cd'),[x,2*s,z],[.62*s,.26*s,.45*s]);}
    else if(kind==='bamboo'||kind==='torii'){for(let b=0;b<4;b++){const xx=x+(b-1.5)*.25*s;cyl(mat('#5c9c57'),[xx,1.75*s,z],.09*s,.12*s,3.4*s,10);for(let h=0;h<3;h++)box(mat('#83bd69'),[xx+(b%2?.25:-.25)*s,(.9+h*.8)*s,z],[.52*s,.08*s,.14*s]);}}
    else if(kind==='candy'){cyl(mat('#ef8dc0'),[x,1.75*s,z],.42*s,.42*s,2.5*s);ball(mat('#fff1fa'),[x,2.95*s,z],[.68*s,.38*s,.68*s]);}
    else {ball(mat(config.accent),[x,1.83*s,z],[1.05*s,1.04*s,1.02*s]);ball(mat('#a6d77e'),[x-.48*s,2.05*s,z+.05*s],[.56*s,.54*s,.57*s]);}
  }
  const treeSpots=[[-12,-11],[-15,-2],[-12,10],[-5,-15],[7,-15],[14,-8],[15,5],[10,14],[-9,15],[-24,-24],[-34,-10],[-31,18],[-20,32],[-5,34],[13,34],[30,25],[37,7],[35,-17],[24,-34],[5,-39]];
  treeSpots.forEach(([x,z],i)=>tree(x,z,.7+(i%3)*.12));
  function house(x,z,color=config.accent){box(mat('#fff1d4'),[x,1.05,z],[3.2,2.1,2.8]);const roof=new THREE.Mesh(new THREE.ConeGeometry(2.7,1.4,4),mat(color));roof.position.set(x,2.8,z);roof.rotation.y=Math.PI/4;roof.castShadow=true;group.add(roof);box(wood,[x,.63,z+1.42],[.7,1.25,.1]);for(const wx of [x-.92,x+.92])box(mat('#a7e9ee'),[wx,1.42,z+1.42],[.58,.62,.08]);}
  function landmark(){const k=config.landmark;
    if(k==='lighthouse'){cyl(pale,[-10,2,-10],.9,1.25,4);cyl(mat('#ef7863'),[-10,2,-10],.93,.93,.65);cyl(mat('#ef7863'),[-10,3.6,-10],.93,.93,.58);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.15,.9,20),mat('#df5d55'));roof.position.set(-10,5.9,-10);group.add(roof);box(mat('#ffec9b'),[-10,4.7,-8.95],[1.25,.42,.12]);}
    else if(k==='torii'){cyl(mat('#bc5f43'),[-10,2,-9],.24,.3,4.2);cyl(mat('#bc5f43'),[-5.8,2,-9],.24,.3,4.2);box(mat('#d5774f'),[-7.9,4.15,-9],[5.4,.32,.55]);box(mat('#963f3c'),[-7.9,4.55,-9],[6,.28,.7]);}
    else if(k==='pyramid'){const p=new THREE.Mesh(new THREE.ConeGeometry(4.6,5,4),mat('#d69e57'));p.position.set(-10,2.35,-10);p.rotation.y=Math.PI/4;p.castShadow=true;group.add(p);}
    else if(k==='igloo'){ball(mat('#dff7ff'),[-10,1.7,-10],[3,2.1,2.7]);ball(groundMat,[-10,.45,-7.4],[1.15,.9,.2]);}
    else if(k==='lantern'){for(let i=0;i<5;i++){const x=-12+i*1.8;cyl(mat('#573b5a'),[x,2.2,-9],.6,.6,1.2);cyl(mat(i%2?'#f2a343':'#e76761'),[x,2.2,-9],.58,.58,.95);cyl(wood,[x,2.85,-9],.72,.55,.13);}}
    else if(k==='cloud'){ball(pale,[-9,1,-10],[3.5,1.1,2.4]);ball(pale,[-11,1.55,-10],[1.5,1.1,1.5]);ball(pale,[-7,1.5,-10],[1.7,1.2,1.5]);house(-9,-10,'#82bddd');}
    else if(k==='rocket'){cyl(mat('#e8eff5'),[-10,2.1,-10],.85,.85,3.5);const nose=new THREE.Mesh(new THREE.ConeGeometry(.85,1.6,24),mat('#e75b63'));nose.position.set(-10,4.65,-10);group.add(nose);for(const x of [-10.8,-9.2]){const fin=new THREE.Mesh(new THREE.ConeGeometry(.55,1.2,3),mat('#58c2d6'));fin.position.set(x,.85,-10);fin.rotation.z=x<-10?.8:-.8;group.add(fin);}cyl(mat('#f5bf54'),[-10,.25,-10],.25,.55,.75);}
    else if(k==='mushroom'){for(let i=0;i<3;i++){const x=-11+i*2;cyl(pale,[x,1.1,-10],.5,.36,1.8);ball(mat(i%2?'#e87a83':'#b567d4'),[x,2.2,-10],[1.25,.65,1.08]);}}
    else if(k==='dinosaur'||k==='fossil'){for(let i=0;i<4;i++)cyl(mat(k==='dinosaur'?'#87a954':'#d6c39d'),[-10+i*.55,1.4,-10],.12,.19,1.2,12);ball(mat(k==='dinosaur'?'#87a954':'#d6c39d'),[-8.5,2.1,-10],[.55,.55,.55]);}
    else if(k==='ship'){box(mat('#8a553d'),[-9,.8,-10],[5,1.4,2.5]);cyl(wood,[-9,3,-10],.12,.15,4);const sail=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.6),pale);sail.position.set(-8.1,3,-9.9);sail.castShadow=true;group.add(sail);}
    else if(k==='coral'){ball(mat('#79d4d4'),[-10,1,-10],[3.2,.5,2.3]);}
    else if(k==='tower'||k==='pagoda'){for(let i=0;i<3;i++){const y=1+i*1.4,w=3.4-i*.65;box(mat('#e8d6ad'),[-10,y,-10],[w,.95,w*.8]);const roof=new THREE.Mesh(new THREE.ConeGeometry(w*.85,.8,4),mat(i%2?'#b75d55':'#d67b5e'));roof.position.set(-10,y+.85,-10);roof.rotation.y=Math.PI/4;group.add(roof);}}
    else if(k==='train'){for(let i=0;i<2;i++){box(mat(i?'#5ea6a0':'#dc6557'),[-11+i*2.3,1,-10],[2,1.55,1.8]);for(const x of [-11.6+i*2.3,-10.4+i*2.3])cyl(black,[x,.25,-9],.28,.28,.16,16);}}
    else if(k==='sunflower'){cyl(wood,[-10,1.7,-10],.22,.3,3.4);for(let i=0;i<8;i++){const a=i*Math.PI/4;ball(mat('#ffcf4e'),[-10+Math.cos(a)*.55,3.4+Math.sin(a)*.55,-10],[.42,.22,.26]);}ball(mat('#81512b'),[-10,3.4,-10],[.32,.32,.32]);}
    else if(k==='maple'){cyl(wood,[-10,1.4,-10],.38,.48,2.8);ball(mat('#d96b43'),[-10,3.4,-10],[2.6,2,2.4]);}
    else if(k==='moon'){ball(mat('#bfc5d7'),[-10,.3,-10],[3.5,.65,3]);for(const [x,z,r] of [[-11,-10,.7],[-9,-11,.45],[-10,-8.5,.55]])ball(mat('#969db5'),[x,.92,z],[r,.13,r]);cyl(mat('#98c7dc'),[-10,2.5,-10],.75,.95,2.6);}
    else {house(-10,-10);house(9,-11,'#83c3dc');house(-12,2,'#e4b458');house(11,2,'#a68bd7');}
  }
  landmark();
  // A few small points of interest differ by biome to make routes easy to read.
  if(['suburb','train','night'].includes(config.landmark)){house(9,-11,'#83c3dc');house(-12,3,'#e4b458');}
  for(let i=0;i<24;i++){const a=i*2.399,r=5+(i*7%10),x=Math.cos(a)*r,z=Math.sin(a)*r;ball(mat(i%2?'#fff7d6':'#ffd85f'),[x,.08,z],[.09,.05,.09]);}
  const fish=[];const gold=mat('#ffbf38',.36),fishEye=mat('#fffaf0',.25),dark=mat('#633f2c');
  config.fish.forEach(([x,z],i)=>{const item=new THREE.Group();item.position.set(x,.95,z);group.add(item);const body=new THREE.Mesh(new THREE.SphereGeometry(.36,20,16),gold);body.scale.set(1,.68,.48);body.castShadow=true;item.add(body);const tail=new THREE.Mesh(new THREE.ConeGeometry(.24,.35,3),gold);tail.position.x=-.42;tail.rotation.z=Math.PI/2;item.add(tail);const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),fishEye);eye.position.set(.18,.12,.16);item.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),dark);pupil.position.set(.2,.12,.195);item.add(pupil);const halo=new THREE.Mesh(new THREE.TorusGeometry(.48,.018,7,24),new THREE.MeshBasicMaterial({color:'#ffe482',transparent:true,opacity:.62}));halo.rotation.x=Math.PI/2;halo.position.y=-.38;item.add(halo);item.userData={baseY:.95,phase:i*1.2,active:true};fish.push(item)});
  const stars=[];const starMat=new THREE.MeshStandardMaterial({color:'#fff5a2',emissive:'#ffcc2b',emissiveIntensity:.7,metalness:.2,roughness:.3});
  config.stars.forEach(([x,z],i)=>{const item=new THREE.Group();item.position.set(x,1.1,z);group.add(item);const shape=new THREE.Shape();for(let j=0;j<10;j++){const a=Math.PI/2+j*Math.PI/5,r=j%2?.23:.5,px=Math.cos(a)*r,py=Math.sin(a)*r;j?shape.lineTo(px,py):shape.moveTo(px,py)}shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.12,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.05,bevelThickness:.04});const mesh=new THREE.Mesh(geo,starMat);mesh.castShadow=true;item.add(mesh);item.userData={baseY:1.1,phase:i*1.8,active:true};stars.push(item)});
  const hazards=[];const hazardMat=mat(config.world===2?'#8fe9ff':config.world===3?'#b5703d':'#8c5770');
  config.hazards.forEach(([x,z],i)=>{const h=new THREE.Group();h.position.set(x,.35,z);group.add(h);const rock=new THREE.Mesh(new THREE.ConeGeometry(.8,.9,6),hazardMat);rock.position.y=.22;rock.castShadow=true;h.add(rock);const ring=new THREE.Mesh(new THREE.TorusGeometry(.8,.045,8,24),new THREE.MeshBasicMaterial({color:'#ff8a64',transparent:true,opacity:.7}));ring.rotation.x=Math.PI/2;ring.position.y=.05;h.add(ring);hazards.push(h)});
  const goal=new THREE.Group();goal.position.set(...config.goal.slice(0,1),0,config.goal[1]);group.add(goal);const gate=new THREE.Mesh(new THREE.TorusGeometry(1.15,.16,12,32),new THREE.MeshStandardMaterial({color:config.accent,emissive:config.accent,emissiveIntensity:.5}));gate.position.y=1.55;gate.castShadow=true;goal.add(gate);const portal=new THREE.Mesh(new THREE.CircleGeometry(.94,32),new THREE.MeshBasicMaterial({color:'#c7a8ff',transparent:true,opacity:.38,side:THREE.DoubleSide}));portal.position.y=1.55;goal.add(portal);
  let boss=null;if(config.boss){boss=new THREE.Group();boss.position.set(0,0,-14);group.add(boss);const body=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),mat('#71527c'));body.position.y=1;body.scale.set(1.1,1.15,.9);body.castShadow=true;boss.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.65,20,16),mat('#9470a1'));head.position.set(0,2.05,0);head.castShadow=true;boss.add(head);for(const x of [-.24,.24]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),mat('#ffd45b'));eye.position.set(x,2.12,.55);boss.add(eye)}boss.userData={health:3,alive:true}}
  const npcs=[];
  function characterNpc(name,color,position,{hostile=false,ears=false}={}){const actor=new THREE.Group();actor.position.set(...position);group.add(actor);const coat=mat(color),face=mat(hostile?'#a9c378':'#f4d4b2'),dark=mat('#293642'),eyeWhite=mat('#fff9ec');
    const torso=new THREE.Mesh(new THREE.SphereGeometry(.43,20,16),coat);torso.position.y=.66;torso.scale.set(.78,1.05,.68);torso.castShadow=true;actor.add(torso);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.37,20,16),face);head.position.set(0,1.36,.08);head.castShadow=true;actor.add(head);
    for(const side of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.105,12,10),eyeWhite);e.position.set(side*.14,1.4,.39);actor.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),dark);p.position.set(side*.14,1.4,.48);actor.add(p);const foot=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),coat);foot.position.set(side*.2,.12,.06);foot.scale.set(1,.6,1.25);actor.add(foot)}
    if(ears){for(const side of [-1,1]){const e=new THREE.Mesh(new THREE.CapsuleGeometry(.085,.48,4,8),coat);e.position.set(side*.22,1.77,0);e.rotation.z=side*-.16;actor.add(e)}}
    const title=hostile?'Thornling':name;actor.userData={name:title,hostile,health:hostile?2:0,alive:true,reward:15,phase:npcs.length*1.7};npcs.push(actor);return actor}
  characterNpc('Mimi Thỏ Trắng','#e5a6ad',[2,0,13],{ears:true});characterNpc('Bắp Cáo Nhỏ','#d99b5d',[-4,0,11]);characterNpc('Thornling','#6b8554',[-4,0,-7],{hostile:true,ears:true});
  // Reset ground atmosphere after adding background color/fog.
  return {group,fish,stars,hazards,goal,boss,npcs,config};
}
