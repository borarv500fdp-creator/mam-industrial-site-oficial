"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Variant = "hero" | "structure" | "maintenance" | "pipes" | "welding" | "plant";

export default function IndustrialScene({ variant = "hero", compact = false }: { variant?: Variant; compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(compact ? 39 : 34, el.clientWidth / Math.max(1, el.clientHeight), .1, 100);
    camera.position.set(0, compact ? .2 : 1.1, compact ? 8 : 10);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !compact, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.15 : 1.6));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xaab8c3, 1.45));
    const key = new THREE.PointLight(0xff762e, compact ? 52 : 85, 25); key.position.set(3, 4, 5); scene.add(key);
    const fill = new THREE.DirectionalLight(0xa8c3d6, 2.8); fill.position.set(-5, 3, -2); scene.add(fill);
    const rim = new THREE.PointLight(0x4d86a5, 28, 18); rim.position.set(-3, -1, 4); scene.add(rim);
    const metal = new THREE.MeshStandardMaterial({ color: 0x78858c, metalness: .88, roughness: .26 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x202a30, metalness: .94, roughness: .3 });
    const orange = new THREE.MeshStandardMaterial({ color: 0xff762e, metalness: .7, roughness: .22, emissive: 0x681d04, emissiveIntensity: .6 });
    const rubber = new THREE.MeshStandardMaterial({ color: 0x111619, metalness: .25, roughness: .8 });
    const rig = new THREE.Group(); scene.add(rig);
    const addBox = (w:number,h:number,d:number,x:number,y:number,z:number,mat=metal, parent=rig) => { const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);parent.add(m);return m; };
    const addPipe = (radius:number,length:number,x:number,y:number,z:number,rotX=0,rotZ=0,mat=metal,parent=rig) => { const m=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,32),mat);m.position.set(x,y,z);m.rotation.set(rotX,0,rotZ);parent.add(m);return m; };

    // Shared industrial skid and detailed machine assembly.
    addBox(4.9,.2,1.9,0,-1.55,0,dark);
    for (const x of [-1.85,1.85]) { addBox(.34,.72,.5,x,-1.08,0,metal); addBox(.55,.12,.7,x,-1.45,0,orange); }
    if (variant === "pipes" || variant === "plant") {
      // Three-dimensional process pipework with elbows, flanges and support frames.
      for (let i=0;i<4;i++) {
        const x=-1.45+i*.95, r=.12+(i%2)*.045;
        addPipe(r,2.5,x,.1,0,0,Math.PI/2, i%2?metal:orange);
        const bend=new THREE.Mesh(new THREE.TorusGeometry(.42,r,12,36,Math.PI),metal);bend.position.set(x,1.05,0);bend.rotation.z=Math.PI;rig.add(bend);
        const flange=new THREE.Mesh(new THREE.TorusGeometry(r*1.65,.055,10,32),orange);flange.position.set(x,-.12,0);flange.rotation.x=Math.PI/2;rig.add(flange);
        addBox(.12,1.3,.14,x,-.75,-.3,dark);
      }
      addPipe(.42,2.8,0,1.55,-.25,0,Math.PI/2,orange);
      addBox(4.8,.12,.15,0,-.15,-.45,dark);
    } else if (variant === "structure") {
      // Steel portal frame, cross bracing and bolted plates.
      for (const x of [-1.9,1.9]) { addBox(.2,3.2,.22,x,.05,0,metal); addBox(.52,.14,.5,x,-1.4,0,orange); }
      addBox(4.1,.22,.24,0,1.62,0,metal);
      for (const x of [-1.2,0,1.2]) { const brace=addBox(.1,3,.12,x,0,.16,orange);brace.rotation.z=x<0?-.62:x>0?.62:0; }
      for (let x=-1.8;x<=1.81;x+=.3) addBox(.06,.06,.32,x,1.78,0,dark);
    } else if (variant === "welding") {
      // Robotic welding cell and articulated arm.
      addBox(2.8,.22,1.5,0,-1.45,0,dark);
      const pedestal=new THREE.Mesh(new THREE.CylinderGeometry(.48,.62,.6,32),orange);pedestal.position.set(-.45,-1.02,0);rig.add(pedestal);
      const joint1=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.8,32),metal);joint1.position.set(-.45,-.35,0);joint1.rotation.z=.3;rig.add(joint1);
      const arm=addBox(.25,1.8,.28,.05,.48,0,orange);arm.rotation.z=-.45;
      const fore=addBox(.2,1.25,.22,.62,1.12,0,metal);fore.rotation.z=.65;
      addPipe(.09,.85,1.03,1.55,0,0,0,dark);
      const sparksGeo=new THREE.BufferGeometry();const pos=new Float32Array(180*3);for(let i=0;i<180;i++){pos[i*3]=1.15+(Math.random()-.5)*1.5;pos[i*3+1]=.65+Math.random()*2;pos[i*3+2]=(Math.random()-.5)*1.2;}sparksGeo.setAttribute("position",new THREE.BufferAttribute(pos,3));const sparks=new THREE.Points(sparksGeo,new THREE.PointsMaterial({color:0xffa15a,size:.045,transparent:true,opacity:.9}));rig.add(sparks);
    } else if (variant === "maintenance") {
      // Open gearbox with rotating gear train and visible machined teeth.
      const gearGroup=new THREE.Group();gearGroup.position.set(0,.05,0);rig.add(gearGroup);
      const gear=(radius:number,teeth:number,x:number,y:number)=>{const g=new THREE.Group();g.position.set(x,y,.15);gearGroup.add(g);const disk=new THREE.Mesh(new THREE.CylinderGeometry(radius*.72,radius*.72,.18,48),dark);disk.rotation.x=Math.PI/2;g.add(disk);const ring=new THREE.Mesh(new THREE.TorusGeometry(radius*.78,.08,12,64),orange);g.add(ring);for(let i=0;i<teeth;i++){const a=i*Math.PI*2/teeth;const tooth=new THREE.Mesh(new THREE.BoxGeometry(.16,.22,.2),metal);tooth.position.set(Math.cos(a)*radius,Math.sin(a)*radius,0);tooth.rotation.z=a;g.add(tooth);}const hub=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.3,24),metal);hub.rotation.x=Math.PI/2;g.add(hub);return g;};
      gear(.9,18,-.65,.1);gear(.56,12,.82,.35);gear(.42,10,.55,-.8);
      addBox(3.2,.16,.18,0,-1.35,.2,dark);
    } else {
      // Hero turbine / pump body with flanges and bolts.
      const body=new THREE.Mesh(new THREE.CylinderGeometry(.92,.92,1.9,64),metal);body.rotation.z=Math.PI/2;rig.add(body);
      const ringGeo=new THREE.TorusGeometry(.94,.105,16,80);for(const x of [-.98,.98]){const ring=new THREE.Mesh(ringGeo,orange);ring.rotation.y=Math.PI/2;ring.position.x=x;rig.add(ring);}
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,2.18,48),dark);hub.rotation.z=Math.PI/2;rig.add(hub);
      addPipe(.28,2.6,0,1.25,-.12,0,0,dark);
      const lip=new THREE.Mesh(new THREE.TorusGeometry(.29,.055,12,48),orange);lip.position.set(0,2.55,-.12);rig.add(lip);
      const flange=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.16,48),metal);flange.rotation.z=Math.PI/2;flange.position.x=1.16;rig.add(flange);
      for(let i=0;i<12;i++){const a=i*Math.PI/6;const bolt=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.19,8),orange);bolt.rotation.z=Math.PI/2;bolt.position.set(1.27,Math.cos(a)*.49,Math.sin(a)*.49);rig.add(bolt);}
    }
    // Technical floor grid and floating particles.
    const grid=new THREE.GridHelper(12,24,0x38505d,0x24333b);grid.position.y=-1.68;grid.material.transparent=true;grid.material.opacity=.3;rig.add(grid);
    const particlesGeo=new THREE.BufferGeometry();const positions=new Float32Array((compact?100:220)*3);for(let i=0;i<positions.length/3;i++){positions[i*3]=(Math.random()-.5)*7;positions[i*3+1]=(Math.random()-.5)*5;positions[i*3+2]=(Math.random()-.5)*3;}particlesGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));const particles=new THREE.Points(particlesGeo,new THREE.PointsMaterial({color:0xff9458,size:compact?.025:.032,transparent:true,opacity:.7}));scene.add(particles);
    rig.rotation.set(-.12,-.42,-.06);rig.position.set(variant==="hero"?1.25:0,0,0);rig.scale.setScalar(compact?.78:.94);
    let mx=0,my=0,raf=0;const pointer=(e:PointerEvent)=>{const r=el.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;};el.addEventListener("pointermove",pointer);
    const resize=()=>{camera.aspect=el.clientWidth/Math.max(1,el.clientHeight);camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);};window.addEventListener("resize",resize);
    const clock=new THREE.Clock();const animate=()=>{const t=clock.getElapsedTime();rig.rotation.y=-.42+Math.sin(t*.24)*.09+mx*.12;rig.rotation.x=-.12+my*.07;particles.rotation.y=t*.025;key.intensity=(compact?48:82)+Math.sin(t*1.8)*9;renderer.render(scene,camera);raf=requestAnimationFrame(animate);};animate();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);el.removeEventListener("pointermove",pointer);scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Points){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(v=>v.dispose());else m.dispose();}});renderer.dispose();if(renderer.domElement.parentNode===el)el.removeChild(renderer.domElement);};
  },[variant,compact]);
  return <div ref={host} className={`industrial-3d ${compact?"industrial-3d-compact":""}`} aria-label={`Cena tridimensional industrial: ${variant}`} />;
}
