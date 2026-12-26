import {createServer} from 'node:http'
import {readFile,realpath} from 'node:fs/promises'
import path from 'node:path'
const root=await realpath('apps/studio-legacy'), port=Number(process.env.PORT||4174)
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.wasm':'application/wasm'}
createServer(async(req,res)=>{
 try{
  const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  const file=await realpath(path.resolve(root,'.'+(route==='/'?'/index.html':route)))
  const type=mime[path.extname(file)]
  if(!file.startsWith(root+path.sep)||!type||!['GET','HEAD'].includes(req.method))throw Error()
  const bytes=await readFile(file)
  res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
  res.end(bytes)
 }catch{res.writeHead(404).end()}
}).listen(port,'127.0.0.1',()=>console.log('PhysicalGuard fixture http://127.0.0.1:'+port))
