const fs=require('fs'),path=require('path')
process.chdir(__dirname)
if(process.argv[2]==='build'){fs.cpSync('src','dist',{recursive:true});process.exit()}
const root=path.resolve(process.argv[2]==='preview'?'dist':'src')
require('http').createServer((req,res)=>{
const file=path.resolve(root,'.'+(req.url==='/'?'/index.html':req.url))
if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
res.setHeader('Content-Type',({'js':'text/javascript','css':'text/css','html':'text/html','webp':'image/webp'})[file.split('.').pop()]||'application/octet-stream')
fs.createReadStream(file).pipe(res)
}).listen(4173,'127.0.0.1')
