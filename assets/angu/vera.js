// Vera rides in the east car. Cabin space: +X screen right from the lobby,
// +Y up, +Z toward the doors. Positions in metres, time in seconds.
const pi=Math.PI, sin=Math.sin, cos=Math.cos;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const angle=x=>Math.atan2(sin(x),cos(x));
const period=6.8;
// Guide points around the car with continuous position and velocity. She comes
// forward, flares at the sill, holds for a look and banks around the back.
const route=[
 [0,   -.39,1.84,-2.09, .54,-.22,.42],
 [.76,  .07,1.46,-1.04, .47, .23,1.57],
 [1.24, .14,1.72,-.64, -.11, .28,0],
 [1.87, .02,1.69,-.79, -.15,-.16,-.22],
 [2.57,-.10,1.59,-.87, -.21,-.04, .06],
 [3.28,-.31,1.72,-.74, -.58, .30,.04],
 [3.92,-.64,1.86,-1.19, 0, -.21,-1.17],
 [4.66,-.06,1.48,-1.89, 1.18,-.27,-.38],
 [5.30, .60,1.62,-1.94, .30, .53,.23],
 [5.86, .31,1.98,-1.94,-1.1, .27,-.33],
 [6.46,-.36,1.95,-2.15,-.54,-.32,-.05],
 [period,-.39,1.84,-2.09,.54,-.22,.42]
];
function course(t){
 let i=1;
 while(route[i][0]<t)i++;
 const a=route[i-1],b=route[i],dt=b[0]-a[0],u=(t-a[0])/dt;
 const blend=u*u*(3-2*u),from=dt*u*(1-u)**2,to=dt*u*u*(u-1);
 return [1,2,3].map(k=>mix(a[k],b[k],blend)+from*a[k+3]+to*b[k+3])
}
export function veraFlight(){
 let x=-.39,y=1.84,z=-2.09,vx=.54,vy=-.22,vz=.42;
 let age=0,t=0,beat=0,yaw=.17,pitch=0,roll=0,turn=0,look=0,flare=0;
 let wasOpen=false,shy=0,side=1,tuck=0,accumulator=0,previous=null,escapeZ=-1,alert=false;
 let playerX=0,playerZ=0;
 const step=1/120;
 function advance(dt,door,eye){
   age+=dt;t=(t+dt)%period;
   const opened=door>.08;
   if(opened&&!wasOpen&&t>3.3)t=0;
   wasOpen=opened;
   let [tx,ty,tz]=course(t);
   const f=ease(door/.7);
   tx+=.035*sin(2.35*age);ty+=.045*sin(3.83*age);
   tz-=.39*(1-f)*ease((tz+1.65)/1.08);
   const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z,dist=Math.hypot(dx,dy,dz);
   // A running player can cross a metre between two wingbeats. Anticipate
   // the closest approach and commit to one side until the player passes.
   const rx=vx-playerX,rz=vz-playerZ;
   const lead=clamp(-(dx*rx+dz*rz)/(rx*rx+rz*rz+.01),0,.31);
   const miss=Math.hypot(dx+lead*rx,dy+.5*lead*vy,dz+lead*rz);
   if(dist>1.12)alert=false;
   if((dist<.78||miss<.72&&Math.hypot(playerX,playerZ)>.38)&&shy<=0&&!alert){
     const pass=eye.x+lead*playerX;
     alert=true;
     shy=1.06;side=Math.abs(dx)>.14?Math.sign(dx):pass>=0?-1:1;
     if(Math.abs(pass+.6*side)>.79)side=-side;
     escapeZ=dz<0?-1:1
   }
   shy=Math.max(0,shy-dt);
   const startle=ease(shy/.64);
   tx=mix(tx,.64*side,startle);ty=mix(ty,2.16,startle);
   tz=mix(tz,clamp(eye.z+escapeZ*.78,-2.19,-.66),startle);
   // Maintain vertical separation when her return path crosses a passenger.
   const clear=Math.min(Math.hypot(dx,dz),Math.hypot(dx+lead*rx,dz+lead*rz),
     Math.hypot(tx-eye.x,tz-eye.z));
   ty=mix(ty,2.15,ease((1-clear)/.46)*ease((.28-eye.z)/.48));
   // A critically damped steering force and a bounded acceleration avoid
   // teleporting on door changes. Keep clearance for the fully opened wing.
   const repel=clamp((.84-dist)*45,0,25)/Math.max(.05,dist);
   let ax=86*(tx-x)-17*vx+dx*repel,ay=98*(ty-y)-18*vy+dy*repel,az=86*(tz-z)-17*vz+dz*repel;
   const limiter=Math.min(1,(14+4*startle)/Math.max(.001,Math.hypot(ax,ay,az)));
   vx+=ax*dt*limiter;vy+=ay*dt*limiter;vz+=az*dt*limiter;
   x=clamp(x+dt*vx,-.68,.68);y=clamp(y+dt*vy,1.08,2.19);z=clamp(z+dt*vz,-2.23,-.61);
   if(Math.abs(x)>=.68)vx=0;
   if(y<=1.08||y>=2.19)vy=0;
   if(z<=-2.23||z>=-.61)vz=0;
   const slow=ease((1.06-Math.hypot(vx,vz))/.78),near=ease((z+1.69)/.68);
   const watch=Math.max(near*ease((3.76-t)/.48),slow*.85,startle);
   const heading=Math.atan2(vx,vz),attention=Math.atan2(eye.x-x,Math.max(.01,eye.z-z));
   const face=heading+angle(attention-heading)*watch;
   const error=angle(face-yaw);
   turn+=clamp(72*error-14*turn,-31,31)*dt;
   yaw=angle(yaw+turn*dt);
   look+=clamp(angle(attention-yaw)-look,-1,1)*dt*8;
   look=clamp(look,-.76,.76);
   const lateral=limiter*(ax*cos(yaw)-az*sin(yaw));
   roll+=(-clamp(Math.atan2(lateral,9.81)+.044*turn,-.66,.66)-roll)*dt*10;
   const brake=near*ease((-az*limiter+.3)/4);
   pitch+=(-clamp(vy*.26+brake*.27+startle*.21,-.32,.52)-pitch)*dt*9;
   flare+=(brake-flare)*dt*11;
   tuck+=(startle-tuck)*dt*10;
   const glide=ease((vz-.86)/.62)*ease((-vy+.02)/.23)*(1-near);
   beat+=dt*2*pi*(4.55+1.35*slow+.75*vy+1.2*tuck-.98*glide+.15*sin(age*5));
   state.glide=glide
 }
 const state={glide:0};
 return (seconds,door,eye)=>{
   const valid=previous&&seconds>0&&seconds<=.12;
   playerX=valid?clamp((eye.x-previous.x)/seconds,-3.3,3.3):0;
   playerZ=valid?clamp((eye.z-previous.z)/seconds,-3.3,3.3):0;
   previous={x:eye.x,z:eye.z};
   accumulator+=clamp(seconds,0,.12);
   while(accumulator+1e-10>=step){advance(step,door,eye);accumulator-=step}
   const blink=1-ease((Math.abs((age+1.68)%3.17-1.59)-.019)/.062);
   const blinkAtDoor=1-ease((Math.abs(t-1.51)-.025)/.067);
   return Object.assign(state,{x,y:y+.014*sin(beat-1.17)*(1-state.glide),z,yaw,roll,pitch,beat,age,
     look,flare,tuck,blink:Math.max(blink,blinkAtDoor,ease((shy-.935)/.07)),turn})
 }
}
export function canSeeVera(eye,bat,open){
 if(eye.z<=-.08)return true;
 if(open<.10)return false;
 const u=clamp((eye.z-.12)/(eye.z-bat.z),0,1);
 const through=mix(eye.x,bat.x,u);
 return Math.abs(through)<Math.min(.965,open*.98-.03)&&Math.abs(mix(eye.x,bat.x,clamp(eye.z/(eye.z-bat.z),0,1)))<.98
}

// Sculpt in centimetres, preserving the model's silhouette at lobby distance.
// Static coloured surfaces are batched per moving part. Only the wings flex.
function sculpt(T,parent,name,make,dynamic=false){
 const positions=[],colors=[],faces=[];
 let cursor=0,geo,position,topology=true;
 function vertex(x,y,z,ink,light=1){
   if(topology){
     positions.push(x,y,z);
     for(const k of [16,8,0]){
       const a=((ink>>k)&255)/255;
       colors.push((a<=.04045?a/12.92:((a+.055)/1.055)**2.4)*light)
     }
   }else position.setXYZ(cursor,x,y,z);
   cursor++
 }
 function grid(n,m,point){
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
     if(topology&&i&&j){
       const h=cursor-m-2;
       faces.push(h,h+1,cursor,cursor,cursor-1,h)
     }
     point(i/n,j/m)
   }
 }
 function ell(x,y,z,a,b,d,ink,rot=0,n=12,m=16){
   grid(n,m,(u,v)=>{
     const phi=pi*(u-.5),theta=v*2*pi,dx=cos(phi)*sin(theta),dy=sin(phi),dz=cos(phi)*cos(theta);
     const l=.60+.42*dy+.20*dz-.14*dx+.28*(1-Math.abs(dz))**3;
     vertex(x+a*dx*cos(rot)-b*dy*sin(rot),y+a*dx*sin(rot)+b*dy*cos(rot),z+d*dz,ink,Math.max(.24,l))
   })
 }
 function tube(n,m,path,radius,ink){
   grid(n,m,(u,v)=>{
     const [x,y,z]=path(u),r=radius(u),a=v*2*pi;
     const [xx,yy,zz]=path(u+.001),dx=xx-x,dy=yy-y,dz=zz-z;
     const h=Math.hypot(dx,dy)||1e-8,l=Math.hypot(h,dz);
     vertex(x+r*(-dy*cos(a)/h-dx*dz*sin(a)/(h*l)),y+r*(dx*cos(a)/h-dy*dz*sin(a)/(h*l)),
       z+r*h*sin(a)/l,ink,.57+.45*sin(a)+.13*cos(a))
   })
 }
 function tuft(a,b,c,r,ink){
   tube(9,7,u=>[0,1,2].map(k=>(1-u)**2*a[k]+2*u*(1-u)*b[k]+u*u*c[k]),
     u=>r*(.02+Math.max(0,sin(pi*(.31+.69*u)))**.81),ink)
 }
 const tools={vertex,grid,ell,tube,tuft};
 make(tools);
 geo=new T.Geometry();
 position=new T.Attribute(new Float32Array(positions),3);
 if(dynamic)position.setUsage(35048);
 geo.setAttribute('position',position);
 geo.setAttribute('color',new T.Attribute(new Float32Array(colors),3));
 geo.setIndex(faces);
 const mesh=new T.Mesh(geo,T.paint);mesh.name=name;parent.add(mesh);
 topology=false;
 if(dynamic){
   mesh.frustumCulled=false;
   mesh.userData.pose=fn=>{cursor=0;fn(tools);position.needsUpdate=true}
 }
 return mesh
}
function character(T,root){
 const neck=new T.Group();root.add(neck);neck.position.set(0,3.95,6.32);
 const black=0x211929,fur=0x66516f,lavender=0xad8eaa,petal=0xea95b1;
 sculpt(T,root,'Vera • ruff',({ell,tuft,grid,vertex})=>{
   ell(0,-2,-1,5.7,6.95,8.35,0x40334f);
   ell(0,-3.5,3,4.9,5.55,4.8,0x938099);
   for(let s of [-1,1]){
     tuft([s*2,-4,-5],[s*5,-8,-6],[s*4.8,-9.35,-8],1.52,black);
     for(let i=0;i<3;i++)tuft([s*(3.86+i*.57),-8,-7],[s*(4+i*.6),-10,-6],[s*(3.7+i*.69),-10.2,-5.5],.31,0xc39486);
     for(let j=0;j<6;j++){
       const a=j/5;
       tuft([s*(1+3*a),-.28,4-a*3],[s*(3+3*a),-4.4,7-a*4],[s*(2.2+5*a),-7.1+4*a,5-a*4],1.45,j%2?0x987991:0xc09cb0)
     }
     grid(9,7,(u,v)=>vertex(s*(1+3.7*u),-3.7+(.4+1.38*u)*(v-.5)*2-.44*u,8+.45*sin(u*pi)+.31*sin(2*pi*v),black,.77+.75*sin(v*2*pi)));
     tuft([s*.9,-4.1,7.75],[s*1.8,-6.4,8.45],[s*3,-8.4,7.4],.66,black)
   }
   ell(0,-4,8.18,1.42,1.65,.66,0xf5bb76);ell(0,-4,8.61,1.05,1.25,.64,0xc12f5b);
   ell(-.34,-3.51,9.24,.25,.31,.12,0xffefdc,0,5,7)
 });
 sculpt(T,neck,'Vera • charcoal and lilac',({ell,tuft,grid,vertex,tube})=>{
   // Deep, cupped pinnae with a dark margin, a rose interior and inner folds.
   for(let s of [-1,1]){
     for(const inner of [false,true])grid(15,12,(u,v)=>{
       const t=inner?.115+.78*u:u,q=2*v-1;
       const width=4.07*(1-t)**.72*(.7+.54*sin(pi*t))*(inner?.75:1);
       const x=s*(5.31+5.39*t+q*width);
       const y=2.52+12.65*t+.68*q*(1-t);
       const z=-.34-2.08*t+1.91*q*q*(1-t)+.9*sin(pi*t)+(inner?1.04:0);
       vertex(x,y,z,inner?(u>.68?0xd68ca9:0xb25a83):(v<.12?lavender:0x463550),inner?.51+.53*t+.17*q:1.14-.33*t)
     });
     tuft([5.1*s,3,1.7],[8.15*s,5,1.34],[9.49*s,10.1,-.41],.94,0xfeabc1);
     tuft([6.8*s,3.7,2.4],[7.97*s,5.4,2.5],[8.21*s,7.7,1.21],1.01,0x74506b)
   }
   ell(0,0,0,9.15,7.74,7.12,fur,0,19,28);
   for(let s of [-1,1]){
     for(let i=0;i<4;i++){
       tuft([s*6.8,1.05-i*.85,1.6],[s*(9.2-.2*i),-.6-i*.68,2.5],[s*(10.36-.63*i),.67-1.63*i,2-i*.35],1.21,i%2?0x8b6f8f:0x675477)
     }
     ell(s*2.34,-2.34,5.31,3.45,2.58,1.57,0xb19ab2,s*.15);
     ell(s*5.55,-1.93,5.25,1.57,.45,.32,0xd38499,s*.15,6,10);
     tuft([s*1.84,1,5.9],[s*4.71,3.9,6],[s*7.8,2.55,4.87],.57,0x352336);
     tube(7,6,u=>[s*(1.77*u),-2.83-.43*sin(u*pi),7.12-.26*u],u=>.108,0x241926);
     tuft([s*1.28,-3.17,7.16],[s*1.19,-3.88,7.17],[s*.82,-4.47,7.22],.354,0xfff0dc)
   }
   ell(0,-2.09,7.16,1.12,.72,.67,0x2a1b34);
   ell(-.25,-1.83,7.79,.47,.18,.09,petal,.08,5,8);
   // Side-swept fringe, dark ribbon and a small garnet clasp.
   for(let i=0;i<6;i++){
     let x=-5.7+i*2;
     tuft([x*.44,6.5,-.65],[x+1.45,7.9,5.27],[x-1.21,2.15+Math.abs(x)*.33,7.32-.45*Math.abs(x)],1.82,[0x90738f,0xb699b0,0x967b9a,0x80678b,0x998099,0x775f80][i])
   }
   tuft([1.29,6.04,5.34],[2.31,4.77,6.77],[-1.27,1.26,7.46],1.21,0xac8aa5);
   tuft([.76,6.16,5.95],[1.47,5.74,6.71],[.33,4.32,7.11],.24,0xfad4de);
   for(const s of [-1,1]){
     grid(12,10,(u,v)=>{
       const x=(.3+3.22*u)*s,y=(v-.5)*(1.2+3*u);
       vertex(-6.44+x*.88-y*.48,5.38+x*.48+y*.88,6.13+.68*sin(pi*u)+.36*cos(v*pi*2),0x2e233b,.45+1.84*Math.pow(cos((v+.1)*pi),6))
     });
     tuft([-6.65,5,4.99],[-7.69+s*1.3,3.7,5.47],[-8.31+s*1.75,1.22,4.63],.66,0x2e233b)
   }
   ell(-6.5,5.32,6.69,.91,.93,.59,0xe7ad69);
   ell(-6.5,5.32,7.21,.67,.72,.42,0xe74779)
 });
 const pony=new T.Group();neck.add(pony);pony.position.set(-7,5.5,3.9);
 sculpt(T,pony,'Vera • side ponytail',({tuft,tube})=>{
   for(let i=0;i<5;i++){
     const curl=u=>[-(3.5+i*.43)*u-(3.92+i*.31)*sin(pi*u)+1.73*sin(2*pi*u)*u,
       (5.41-i*.37)*sin(1.57*pi*u)-u*(4.44+i*1.24),-.3*i-4.8*u+1.3*sin(pi*u)];
     tube(19,9,curl,u=>(1.43-.09*i)*((1-u)**.58+.012),[0xb393ac,0x876a91,0x5d456a,0x88638a,0x412d53][i]);
     if(!i)tuft([-1.4,1.85,.72],[-3.1,2.16,1.48],[-4.1,.55,.03],.33,0xf3cadd)
   }
 });
 const eyes=[];
 for(const s of [-1,1]){
   const lid=new T.Group();neck.add(lid);lid.position.set(s*4.22,.14,5.79);lid.rotation.y=s*.37;eyes.push(lid);
   sculpt(T,lid,'Vera • ruby eyes',({ell,tuft})=>{
     ell(0,0,0,2.64,2.66,1.22,0x200f29);
     ell(0,-.14,.53,2.26,2.34,1.14,0x9b1049);
     ell(0,-.65,1,1.97,1.74,.93,0xf73473);
     ell(0,-1.41,1.46,1.37,.74,.55,0xff9772);
     ell(-s*.15,.26,1.38,1.03,1.68,.79,0x270e26);
     ell(-.73,.98,2.06,.61,.66,.18,0xfff3fc,.22,7,10);
     ell(.87,-.92,1.97,.22,.24,.13,0xffedce,0,5,7);
     tuft([s*1.41,1.61,.47],[s*2.65,1.3,.45],[s*3.13,2.21,.2],.43,0x211125)
   })
 }
 return {eyes,neck,pony}
}

// The trailing edge spans the long fingers. The wrist leads the tips,
// which curl inward on the recovery stroke, drawing slack into the membrane.
function wings(T,body){
 const rest={beat:0,turn:0,glide:0,tuck:0,flare:0};
 function flex(f,{grid,vertex,tube}){
   for(const s of [-1,1]){
     const t=f.beat+s*clamp(f.turn*.042,-.15,.15);
     const power=(1-.78*f.glide)*(1-.29*f.tuck);
     const stroke=.61*power*sin(t)-.115+.105*f.flare;
     const sweep=.15+power*.29*sin(t-.98);
     const fold=clamp((.5+.5*cos(t-.16))*.46*power+.51*f.tuck,0,.88);
     const span=1-.43*fold;
     function joint(x,y,z,w=0){
       const a=stroke-s*.042*f.turn+w*(sweep-.14);
       const r=(x-4.5)*span,h=y-1;
       return [s*(4.5+r*cos(a)-h*sin(a)),1+r*sin(a)+h*cos(a),z-fold*(x-4)*.29+w*(5*f.flare+3.6*sin(t-1.25))]
     }
     const shoulder=joint(4.5,1,1),elbow=joint(13,6.55,-4-fold*6),wrist=joint(23,13.7,3.5);
     const fingers=[joint(54,2.6-7*fold,-4,1),joint(38,-6.4-4*fold,-10,.86),
       joint(25,-10,-12,.63),joint(13,-10.7,-11,.32),joint(5,-7,-6),shoulder];
     const curve=(a,b,h,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)+h*4*u*(1-u),mix(a[2],b[2],u)];
     const bones=[5.6,1.9,.94,.38,0,0];
     const finger=(j,u)=>curve(wrist,fingers[j],bones[j],u);
     const trailing=[6.8,5.3,3.9,2.1,0];
     for(let j=0;j<5;j++){
       const skin=(u,v)=>{
         const a=finger(j,u),b=finger(j+1,u),arc=4*v*(1-v);
         const slack=sin(pi*u)*arc;
         return [mix(a[0],b[0],v),mix(a[1],b[1],v)+trailing[j]*arc*u**3.7,
           mix(a[2],b[2],v)+slack*(1.66+2.13*fold)+.56*arc*u*u]
       };
       grid(12,9,(u,v)=>{
         const a=skin(u,v);
         const shade=.53+.43*sin(pi*v)**.62+.22*sin(pi*u)+.13*cos(v*pi*8)*u;
         const dye=u===1?0xf49fa7:u>.89?0xba527e:u>.73?0x983c73:u>.47?0x692956:u>.25?0x50234d:0x3d213e;
         vertex(...a,dye,shade*(j===4?.73:1))
       });
       if(j<4){
         tube(13,5,v=>skin(1,v),v=>.26-.071*sin(pi*v),0x3d1c3b);
         tube(10,6,u=>finger(j,u),u=>(j?.75:1.27)*(1-.78*u),0x2f1b37);
         tube(9,4,u=>{const p=finger(j,u);p[2]+=(j?.72:1.18)*(1-.78*u);return p},u=>.23*(1-.68*u),j?0x995573:0xc78691)
       }
     }
     const limb=u=>u<.45?curve(shoulder,elbow,.75,u/.45):curve(elbow,wrist,.4,(u-.45)/.55);
     grid(11,6,(u,v)=>{
       const a=limb(1-u),b=finger(5,u);
       vertex(mix(a[0],b[0],v),mix(a[1],b[1],v),mix(a[2],b[2],v),0x5a304e,.54+.36*sin(pi*v))
     });
     tube(16,8,limb,u=>1.88-.76*u,0x42304c);
     tube(10,6,u=>[wrist[0]+s*u*1.96,wrist[1]+3.52*u-.94*u*u,wrist[2]+u*1.33],u=>.89*(1-u)+.06,0xf2c4a6)
   }
 }
 const flight=sculpt(T,body,'Vera • articulated wings',tools=>flex(rest,tools),true);
 return state=>flight.userData.pose(tools=>flex(state,tools))
}
export function createVera(engine,root){
 const T={...engine,paint:new engine.Material({vertexColors:true,side:2,toneMapped:false})};
 const body=new T.Group();root.add(body);body.scale.setScalar(.01);
 const {eyes,neck,pony}=character(T,body),flap=wings(T,body),advance=veraFlight();
 let last=null;
 root.name='anomaly.preserve';root.visible=false;
 // The elevator travels between floors 1 and 3. Its cabin has one shared stamp.
 return (time,world,camera,room)=>{
   const level=world.level,door=world.carOpen;
   const inCar=room==='lift1'||room==='lift3',outside=room==='liftlobby1'||room==='liftlobby3';
   if((level!==1&&level!==3)||(!inCar&&!outside)){
     root.visible=false;last=null;return false
   }
   const floor=world.floorAt(-25.46,10);
   const eye={x:10-camera.position.z,y:camera.position.y-floor,z:camera.position.x+24};
   const dt=last===null?0:time-last;last=time;
   const f=advance(dt,door,eye);
   root.visible=inCar||door>.001;
   if(!root.visible)return false;
   root.position.set(-24+f.z,floor+f.y,10-f.x);
   root.rotation.set(f.pitch,pi/2+f.yaw,f.roll,'YXZ');
   neck.rotation.set(-f.pitch*.72+.042*sin(3.75*f.age),f.look*.68,-.63*f.roll+.115*sin(f.age*2.12),'YXZ');
   pony.rotation.set(.12+.09*sin(f.beat-.87),-.04*f.turn,.12*sin(f.age*4.61)-.21*f.roll);
   for(const eye of eyes)eye.scale.y=1-.955*f.blink;
   flap(f);
   return canSeeVera(eye,f,door)
 }
}

