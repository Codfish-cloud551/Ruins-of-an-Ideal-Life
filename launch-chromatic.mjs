import http from 'node:http';
import {readFileSync, statSync, createReadStream} from 'node:fs';
import {resolve, dirname, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

const here=dirname(fileURLToPath(import.meta.url));
const id='v1.6.5-shadow';
const types={'.css':'text/css','.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.glb':'model/gltf-binary','.mp4':'video/mp4','.wav':'audio/wav'};
export async function serve(dist){
  const root=resolve(dist);
  const html=readFileSync(resolve(root,'index.html'),'utf8');
  if(!html.includes(id)||!html.includes('RUINS OF AN IDEAL LIFE')) throw Error('Wrong production build');
  for(const [,file] of html.matchAll(/"(\/assets\/[^"]+)"/g)) statSync(resolve(root,file.slice(1)));
  const server=http.createServer((req,res)=>{
    const rel=req.url.split('?')[0].slice(1)||'index.html';
    const file=resolve(root,rel);
    const type=types[extname(file)];
    const stat=file.startsWith(root+sep)&&type&&statSync(file,{throwIfNoEntry:false});
    if(!stat?.isFile()){res.writeHead(404);res.end();return}
    const headers={'Content-Type':type,'Cache-Control':'no-store','X-Ruins':id,'Accept-Ranges':'bytes'};
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range??'');
    const start=range?Number(range[1]):0,end=Math.min(stat.size-1,range?.[2]?Number(range[2]):stat.size-1);
    if(start>end){res.writeHead(416);res.end();return}
    if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size;
    res.writeHead(range?206:200,{...headers,'Content-Length':end-start+1});
    if(req.method==='HEAD')return res.end();
    const stream=createReadStream(file,{start,end});
    res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res);
  });
  for(let port=4196;port<4296;port++){
    try{server.listen(port,'127.0.0.1');await once(server,'listening')}
    catch(e){if(['EADDRINUSE','EACCES'].includes(e.code))continue;throw e}
    const url='http://127.0.0.1:'+port+'/';
    try{
      const test=await fetch(url,{signal:AbortSignal.timeout(5000)});
      if(!test.ok||test.headers.get('x-ruins')!==id||await test.text()!==html)throw Error('Verification failed');
      return {server,url};
    }catch(e){server.close();throw e}
  }
  throw Error('No available port');
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const {server,url}=await serve(resolve(here));
  const target=url+(process.argv.includes('--safe')?'?objectSound=0':'');
  console.log('RUINS OF AN IDEAL LIFE / V1.6.5 THE ARCHAEOLOGY OF AN UNLIVED FUTURE     '+target+'\nKeep open. Ctrl+C to stop.');
  if(process.argv.includes('--self-test'))server.close();
  else if(!process.argv.includes('--no-open'))spawn('rundll32.exe',['url.dll,FileProtocolHandler',target],{windowsHide:true,stdio:'ignore'}).unref();
}
