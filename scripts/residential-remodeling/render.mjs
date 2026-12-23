import {spawn} from 'node:child_process';import fs from 'node:fs';import {fileURLToPath} from 'node:url';import path from 'node:path';
// node render.mjs <scenes.js> <scene> <width> <height> <samples> <out.f32> [variant]
const [,,file,name,W,H,spp,out,v='']=process.argv;const here=path.dirname(fileURLToPath(import.meta.url));const port=9000+Math.floor(Math.random()*900);
const dir=fs.mkdtempSync(path.join(here,'chr-'));const c=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${dir}`,'--no-first-run','--use-angle=metal','--enable-gpu','about:blank'],{stdio:'ignore'});
const LIM=+(process.env.LIM||60)*1000;setTimeout(()=>{console.error('gave up',name,v);c.kill('SIGKILL');fs.rmSync(dir,{recursive:true,force:true});process.exit(1)},LIM).unref();const w=ms=>new Promise(r=>setTimeout(r,ms));let ws;
try{let t;for(let i=0;i<60&&!t;i++){await w(250);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)P[m.id]?.(m.result??m.error)};
const J=async x=>{const r=await new Promise(q=>{P[++id]=q;ws.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression:x,awaitPromise:true,returnByValue:true}}))});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
for(const f of ['tracer.js','kit.js',file])await J(fs.readFileSync(path.join(here,f),'utf8')+';0');
const t0=Date.now();const b=await J(`(async()=>{const s=SCENES[${JSON.stringify(name)}](${JSON.stringify(v)});return trace(s,${W},${H},${spp},s.lights)})()`);fs.writeFileSync(out,Buffer.from(b,'base64'));console.log(name,v,((Date.now()-t0)/1000).toFixed(1)+'s');
}catch(e){console.error(String(e).slice(0,900));process.exitCode=1}finally{ws?.close();c.kill();await w(400);fs.rmSync(dir,{recursive:true,force:true})}
